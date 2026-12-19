import { useQuery } from '@apollo/client';
import { useRecoilValue } from 'recoil';
import { GET_FOLLOW_UP_ALERTS } from '../graphql/person-leads.queries';

export const useMyDayLeads = (staffId: string) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const { data, loading, refetch } = useQuery(GET_FOLLOW_UP_ALERTS, {
    variables: {
      today: today.toISOString(),
      tomorrow: tomorrow.toISOString(),
    },
    pollInterval: 60_000,
  });

  const allLeads = data?.people?.edges?.map((e: { node: Record<string, unknown> }) => e.node) ?? [];
  const myLeads = allLeads.filter((l: Record<string, unknown>) => {
    const assigned = l.assignedTo as { id?: string } | null;
    return assigned?.id === staffId;
  });

  const overdue = myLeads.filter((l: Record<string, unknown>) => {
    return l.followUpDate && new Date(l.followUpDate as string) < today;
  });

  const dueToday = myLeads.filter((l: Record<string, unknown>) => {
    if (!l.followUpDate) return false;
    const d = new Date(l.followUpDate as string);
    return d >= today && d < tomorrow;
  });

  return { myLeads, overdue, dueToday, loading, refetch };
};
