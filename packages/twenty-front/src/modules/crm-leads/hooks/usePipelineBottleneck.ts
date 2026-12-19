import { useQuery } from '@apollo/client';
import { GET_PIPELINE_STATS } from '../graphql/person-leads.queries';

const STAGE_ORDER = ['NEW', 'CONTACTED', 'QUALIFIED', 'CONVERTED', 'LOST'];

type PersonNode = {
  id: string;
  leadStage: string;
  leadQuality: string;
  leadStageChangedAt: string;
  createdAt: string;
};

export const usePipelineBottleneck = () => {
  const { data, loading } = useQuery(GET_PIPELINE_STATS, { pollInterval: 120_000 });

  const people: PersonNode[] = data?.people?.edges?.map((e: { node: PersonNode }) => e.node) ?? [];

  const countByStage = STAGE_ORDER.reduce<Record<string, number>>((acc, s) => {
    acc[s] = 0;
    return acc;
  }, {});

  const avgDaysByStage = STAGE_ORDER.reduce<Record<string, number>>((acc, s) => {
    acc[s] = 0;
    return acc;
  }, {});

  const daysAccum: Record<string, number[]> = {};

  for (const person of people) {
    const stage = person.leadStage;
    if (!stage) continue;
    countByStage[stage] = (countByStage[stage] ?? 0) + 1;

    const ref = person.leadStageChangedAt ?? person.createdAt;
    if (ref) {
      const days = (Date.now() - new Date(ref).getTime()) / 86_400_000;
      daysAccum[stage] = daysAccum[stage] ?? [];
      daysAccum[stage].push(days);
    }
  }

  for (const stage of STAGE_ORDER) {
    const arr = daysAccum[stage] ?? [];
    avgDaysByStage[stage] = arr.length > 0 ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) : 0;
  }

  const bottleneck = STAGE_ORDER.reduce((max, s) =>
    (avgDaysByStage[s] ?? 0) > (avgDaysByStage[max] ?? 0) ? s : max,
    STAGE_ORDER[0],
  );

  return { countByStage, avgDaysByStage, bottleneck, loading };
};
