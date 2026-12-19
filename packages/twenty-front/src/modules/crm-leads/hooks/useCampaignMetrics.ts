import { useQuery } from '@apollo/client';
import { GET_CAMPAIGNS } from '../graphql/campaign.queries';

type CampaignMetricsNode = {
  id: string;
  date: string;
  impressions: number;
  clicks: number;
  leads: number;
  spendCents: number;
  costPerLeadCents: number;
};

type CampaignNode = {
  id: string;
  name: string;
  status: string;
  objective: string;
  budgetCents: number;
  startDate: string;
  endDate: string;
  campaignMetrics: { edges: Array<{ node: CampaignMetricsNode }> };
};

export const useCampaignMetrics = () => {
  const { data, loading, error } = useQuery(GET_CAMPAIGNS, {
    pollInterval: 300_000,
  });

  const campaigns: CampaignNode[] = data?.campaigns?.edges?.map((e: { node: CampaignNode }) => e.node) ?? [];

  const totals = campaigns.reduce(
    (acc, c) => {
      const latest = c.campaignMetrics?.edges?.[0]?.node;
      if (latest) {
        acc.leads += latest.leads;
        acc.clicks += latest.clicks;
        acc.spendCents += latest.spendCents;
      }
      return acc;
    },
    { leads: 0, clicks: 0, spendCents: 0 },
  );

  const cpl = totals.leads > 0 ? Math.round(totals.spendCents / totals.leads) : 0;

  return { campaigns, totals: { ...totals, cplCents: cpl }, loading, error };
};
