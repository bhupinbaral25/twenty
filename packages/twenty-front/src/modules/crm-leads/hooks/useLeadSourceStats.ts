import { useQuery } from '@apollo/client';
import { GET_LEAD_SOURCE_STATS } from '../graphql/person-leads.queries';

type LeadSourceNode = {
  id: string;
  platform: string;
  createdAt: string;
};

export const useLeadSourceStats = () => {
  const { data, loading } = useQuery(GET_LEAD_SOURCE_STATS, { pollInterval: 120_000 });

  const sources: LeadSourceNode[] = data?.leadSources?.edges?.map((e: { node: LeadSourceNode }) => e.node) ?? [];

  const byPlatform = sources.reduce<Record<string, number>>((acc, s) => {
    acc[s.platform] = (acc[s.platform] ?? 0) + 1;
    return acc;
  }, {});

  return {
    total: sources.length,
    facebook: byPlatform['FACEBOOK'] ?? 0,
    instagram: byPlatform['INSTAGRAM'] ?? 0,
    bulkUpload: byPlatform['BULK_UPLOAD'] ?? 0,
    manual: byPlatform['MANUAL'] ?? 0,
    loading,
  };
};
