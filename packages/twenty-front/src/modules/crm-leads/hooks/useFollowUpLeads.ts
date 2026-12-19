import { useQuery } from '@apollo/client';
import { GET_FOLLOW_UP_ALERTS } from '../graphql/person-leads.queries';

export const useFollowUpLeads = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const { data, loading, error, refetch } = useQuery(GET_FOLLOW_UP_ALERTS, {
    variables: {
      today: today.toISOString(),
      tomorrow: tomorrow.toISOString(),
    },
    pollInterval: 60_000,
  });

  const leads = data?.people?.edges?.map((e: { node: unknown }) => e.node) ?? [];
  const overdueLeads = leads.filter((l: { followUpDate: string; followUpStatus: string }) => {
    return new Date(l.followUpDate) < today && l.followUpStatus !== 'COMPLETED';
  });

  return { leads, overdueLeads, total: data?.people?.totalCount ?? 0, loading, error, refetch };
};
