import styled from '@emotion/styled';
import { useMutation } from '@apollo/client';
import { useMyDayLeads } from '../../hooks/useMyDayLeads';
import { SET_FOLLOW_UP, UPDATE_LEAD_STAGE } from '../../graphql/person-leads.queries';

type StaffDashboardProps = {
  staffId: string;
};

const StyledPage = styled.div`
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const StyledSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const StyledSectionTitle = styled.h2`
  font-size: ${({ theme }) => theme.font.size.lg};
  font-weight: ${({ theme }) => theme.font.weight.semiBold};
  color: ${({ theme }) => theme.font.color.primary};
  margin: 0;
`;

const StyledLeadRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 120px 120px 100px auto;
  gap: 12px;
  align-items: center;
  padding: 12px 16px;
  background: ${({ theme }) => theme.background.secondary};
  border: 1px solid ${({ theme }) => theme.border.color.medium};
  border-radius: 8px;
`;

const StyledName = styled.span`
  font-size: ${({ theme }) => theme.font.size.sm};
  font-weight: ${({ theme }) => theme.font.weight.semiBold};
  color: ${({ theme }) => theme.font.color.primary};
`;

const StyledMeta = styled.span`
  font-size: ${({ theme }) => theme.font.size.xs};
  color: ${({ theme }) => theme.font.color.tertiary};
`;

const StyledBadge = styled.span<{ variant?: 'danger' | 'warning' | 'success' }>`
  padding: 2px 8px;
  border-radius: 4px;
  font-size: ${({ theme }) => theme.font.size.xs};
  font-weight: ${({ theme }) => theme.font.weight.semiBold};
  background: ${({ variant, theme }) => {
    if (variant === 'danger') return theme.color.red20;
    if (variant === 'warning') return theme.color.yellow20;
    if (variant === 'success') return theme.color.green20;
    return theme.background.tertiary;
  }};
  color: ${({ variant, theme }) => {
    if (variant === 'danger') return theme.color.red;
    if (variant === 'warning') return theme.color.yellow;
    if (variant === 'success') return theme.color.green;
    return theme.font.color.secondary;
  }};
`;

const StyledSelect = styled.select`
  font-size: ${({ theme }) => theme.font.size.xs};
  border: 1px solid ${({ theme }) => theme.border.color.medium};
  border-radius: 4px;
  padding: 4px 6px;
  background: ${({ theme }) => theme.background.primary};
  color: ${({ theme }) => theme.font.color.primary};
`;

const StyledButton = styled.button`
  font-size: ${({ theme }) => theme.font.size.xs};
  padding: 4px 10px;
  border-radius: 4px;
  border: 1px solid ${({ theme }) => theme.border.color.medium};
  background: ${({ theme }) => theme.background.primary};
  color: ${({ theme }) => theme.font.color.primary};
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.background.tertiary};
  }
`;

const STAGES = ['NEW', 'CONTACTED', 'QUALIFIED', 'CONVERTED', 'LOST'];

type LeadNode = {
  id: string;
  name: { firstName: string; lastName: string };
  phones: { primaryPhoneNumber: string } | null;
  followUpDate: string | null;
  followUpStatus: string | null;
  leadQuality: string | null;
  leadStage: string | null;
  callLogs: { edges: Array<{ node: { outcome: string; calledAt: string } }> };
};

export const StaffDashboard = ({ staffId }: StaffDashboardProps) => {
  const { overdue, dueToday, myLeads, loading, refetch } = useMyDayLeads(staffId);
  const [updateStage] = useMutation(UPDATE_LEAD_STAGE);
  const [setFollowUp] = useMutation(SET_FOLLOW_UP);

  const handleStageChange = async (personId: string, stage: string) => {
    await updateStage({ variables: { personId, stage } });
    refetch();
  };

  const handleCompleteFollowUp = async (personId: string) => {
    await setFollowUp({ variables: { personId, date: new Date().toISOString() } });
    refetch();
  };

  const renderLead = (lead: LeadNode, variant?: 'danger' | 'warning') => {
    const name = `${lead.name?.firstName ?? ''} ${lead.name?.lastName ?? ''}`.trim();
    const lastCall = lead.callLogs?.edges?.[0]?.node;

    return (
      <StyledLeadRow key={lead.id}>
        <div>
          <StyledName>{name || 'Unknown'}</StyledName>
          <br />
          <StyledMeta>{lead.phones?.primaryPhoneNumber ?? '—'}</StyledMeta>
        </div>
        <StyledBadge variant={variant}>{lead.followUpDate ? new Date(lead.followUpDate).toLocaleDateString() : '—'}</StyledBadge>
        <StyledBadge>{lead.leadQuality ?? '—'}</StyledBadge>
        <StyledSelect
          value={lead.leadStage ?? ''}
          onChange={(e) => handleStageChange(lead.id, e.target.value)}
        >
          {STAGES.map((s) => <option key={s} value={s}>{s}</option>)}
        </StyledSelect>
        <StyledButton onClick={() => handleCompleteFollowUp(lead.id)}>Done</StyledButton>
      </StyledLeadRow>
    );
  };

  if (loading) return <div>Loading...</div>;

  return (
    <StyledPage>
      {overdue.length > 0 && (
        <StyledSection>
          <StyledSectionTitle>Overdue ({overdue.length})</StyledSectionTitle>
          {(overdue as LeadNode[]).map((lead) => renderLead(lead, 'danger'))}
        </StyledSection>
      )}

      <StyledSection>
        <StyledSectionTitle>Due Today ({dueToday.length})</StyledSectionTitle>
        {dueToday.length === 0 && <StyledMeta>Nothing scheduled for today</StyledMeta>}
        {(dueToday as LeadNode[]).map((lead) => renderLead(lead, 'warning'))}
      </StyledSection>

      <StyledSection>
        <StyledSectionTitle>All My Leads ({myLeads.length})</StyledSectionTitle>
        {(myLeads as LeadNode[]).filter((l) => !overdue.includes(l as never) && !dueToday.includes(l as never)).map((lead) => renderLead(lead))}
      </StyledSection>
    </StyledPage>
  );
};
