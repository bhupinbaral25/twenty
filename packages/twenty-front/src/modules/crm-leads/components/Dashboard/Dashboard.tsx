import styled from '@emotion/styled';
import { useCampaignMetrics } from '../../hooks/useCampaignMetrics';
import { useFollowUpLeads } from '../../hooks/useFollowUpLeads';
import { useLeadSourceStats } from '../../hooks/useLeadSourceStats';
import { usePipelineBottleneck } from '../../hooks/usePipelineBottleneck';

const StyledDashboard = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 20px;
  padding: 24px;
`;

const StyledPanel = styled.div`
  background: ${({ theme }) => theme.background.secondary};
  border: 1px solid ${({ theme }) => theme.border.color.medium};
  border-radius: 8px;
  padding: 20px;
`;

const StyledPanelTitle = styled.h3`
  font-size: ${({ theme }) => theme.font.size.md};
  font-weight: ${({ theme }) => theme.font.weight.semiBold};
  color: ${({ theme }) => theme.font.color.primary};
  margin: 0 0 16px 0;
`;

const StyledStat = styled.div`
  font-size: 32px;
  font-weight: ${({ theme }) => theme.font.weight.bold};
  color: ${({ theme }) => theme.font.color.primary};
`;

const StyledSubStat = styled.div`
  font-size: ${({ theme }) => theme.font.size.sm};
  color: ${({ theme }) => theme.font.color.tertiary};
  margin-top: 4px;
`;

const StyledAlertBadge = styled.span<{ variant: 'danger' | 'warning' }>`
  display: inline-block;
  background: ${({ variant, theme }) =>
    variant === 'danger' ? theme.color.red20 : theme.color.yellow20};
  color: ${({ variant, theme }) =>
    variant === 'danger' ? theme.color.red : theme.color.yellow};
  border-radius: 4px;
  padding: 2px 8px;
  font-size: ${({ theme }) => theme.font.size.xs};
  font-weight: ${({ theme }) => theme.font.weight.semiBold};
`;

const StyledStageBar = styled.div`
  display: flex;
  gap: 8px;
  flex-direction: column;
`;

const StyledStageRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const StyledStageLabel = styled.span`
  font-size: ${({ theme }) => theme.font.size.sm};
  color: ${({ theme }) => theme.font.color.secondary};
  width: 100px;
`;

const StyledStageCount = styled.span`
  font-size: ${({ theme }) => theme.font.size.sm};
  font-weight: ${({ theme }) => theme.font.weight.semiBold};
  color: ${({ theme }) => theme.font.color.primary};
  width: 32px;
  text-align: right;
`;

const StyledProgressTrack = styled.div`
  flex: 1;
  height: 6px;
  background: ${({ theme }) => theme.background.tertiary};
  border-radius: 3px;
  overflow: hidden;
`;

const StyledProgressFill = styled.div<{ pct: number; isBottleneck: boolean }>`
  height: 100%;
  width: ${({ pct }) => pct}%;
  background: ${({ isBottleneck, theme }) =>
    isBottleneck ? theme.color.red : theme.color.blue};
  border-radius: 3px;
  transition: width 0.3s ease;
`;

const STAGE_ORDER = ['NEW', 'CONTACTED', 'QUALIFIED', 'CONVERTED', 'LOST'];

export const Dashboard = () => {
  const { leads, overdueLeads, total: followUpTotal, loading: followUpLoading } = useFollowUpLeads();
  const { campaigns, totals, loading: campaignLoading } = useCampaignMetrics();
  const { total: sourceTotal, facebook, instagram, bulkUpload, manual } = useLeadSourceStats();
  const { countByStage, avgDaysByStage, bottleneck, loading: pipelineLoading } = usePipelineBottleneck();

  const maxCount = Math.max(...STAGE_ORDER.map((s) => countByStage[s] ?? 0), 1);

  const formatCents = (cents: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(cents / 100);

  return (
    <StyledDashboard>
      {/* Panel 1: Follow-up alerts */}
      <StyledPanel>
        <StyledPanelTitle>Follow-up Alerts</StyledPanelTitle>
        <StyledStat>{followUpTotal}</StyledStat>
        <StyledSubStat>leads pending follow-up</StyledSubStat>
        {overdueLeads.length > 0 && (
          <StyledAlertBadge variant="danger" style={{ marginTop: 12 }}>
            {overdueLeads.length} overdue
          </StyledAlertBadge>
        )}
      </StyledPanel>

      {/* Panel 2: Pipeline funnel */}
      <StyledPanel>
        <StyledPanelTitle>Pipeline</StyledPanelTitle>
        <StyledStageBar>
          {STAGE_ORDER.map((stage) => (
            <StyledStageRow key={stage}>
              <StyledStageLabel>{stage}</StyledStageLabel>
              <StyledProgressTrack>
                <StyledProgressFill
                  pct={Math.round(((countByStage[stage] ?? 0) / maxCount) * 100)}
                  isBottleneck={stage === bottleneck}
                />
              </StyledProgressTrack>
              <StyledStageCount>{countByStage[stage] ?? 0}</StyledStageCount>
            </StyledStageRow>
          ))}
        </StyledStageBar>
        {bottleneck && (
          <StyledSubStat style={{ marginTop: 12 }}>
            Bottleneck: {bottleneck} ({avgDaysByStage[bottleneck]} avg days)
          </StyledSubStat>
        )}
      </StyledPanel>

      {/* Panel 3: Lead sources */}
      <StyledPanel>
        <StyledPanelTitle>Lead Sources</StyledPanelTitle>
        <StyledStat>{sourceTotal}</StyledStat>
        <StyledSubStat>total leads</StyledSubStat>
        <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 4 }}>
          <StyledSubStat>Facebook: {facebook}</StyledSubStat>
          <StyledSubStat>Instagram: {instagram}</StyledSubStat>
          <StyledSubStat>Bulk Upload: {bulkUpload}</StyledSubStat>
          <StyledSubStat>Manual: {manual}</StyledSubStat>
        </div>
      </StyledPanel>

      {/* Panel 4: Campaign performance */}
      <StyledPanel>
        <StyledPanelTitle>Campaign Performance</StyledPanelTitle>
        <StyledStat>{totals.leads}</StyledStat>
        <StyledSubStat>leads from {campaigns.length} campaigns</StyledSubStat>
        <div style={{ marginTop: 12 }}>
          <StyledSubStat>Total spend: {formatCents(totals.spendCents)}</StyledSubStat>
          <StyledSubStat>CPL: {formatCents(totals.cplCents)}</StyledSubStat>
        </div>
      </StyledPanel>

      {/* Panel 5: Active campaigns list */}
      <StyledPanel>
        <StyledPanelTitle>Active Campaigns</StyledPanelTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {campaigns.filter((c) => c.status === 'ACTIVE').slice(0, 5).map((c) => (
            <StyledStageRow key={c.id}>
              <StyledStageLabel style={{ width: 'auto', flex: 1 }}>{c.name}</StyledStageLabel>
              <StyledStageCount style={{ width: 'auto' }}>
                {c.campaignMetrics?.edges?.[0]?.node?.leads ?? 0} leads
              </StyledStageCount>
            </StyledStageRow>
          ))}
          {campaigns.filter((c) => c.status === 'ACTIVE').length === 0 && (
            <StyledSubStat>No active campaigns</StyledSubStat>
          )}
        </div>
      </StyledPanel>

      {/* Panel 6: Lead quality breakdown */}
      <StyledPanel>
        <StyledPanelTitle>Lead Quality</StyledPanelTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {(['HOT', 'WARM', 'COLD', 'DEAD'] as const).map((quality) => {
            const count = leads.filter((l: { leadQuality: string }) => l.leadQuality === quality).length;
            return (
              <StyledStageRow key={quality}>
                <StyledStageLabel>{quality}</StyledStageLabel>
                <StyledStageCount>{count}</StyledStageCount>
              </StyledStageRow>
            );
          })}
        </div>
      </StyledPanel>

      {/* Panel 7: Overdue follow-ups list */}
      <StyledPanel>
        <StyledPanelTitle>Overdue Follow-ups</StyledPanelTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {overdueLeads.slice(0, 8).map((lead: Record<string, unknown>) => {
            const name = lead.name as { firstName: string; lastName: string };
            const followUpDate = lead.followUpDate as string;
            return (
              <StyledStageRow key={lead.id as string}>
                <StyledStageLabel style={{ width: 'auto', flex: 1 }}>
                  {name?.firstName} {name?.lastName}
                </StyledStageLabel>
                <StyledAlertBadge variant="danger">
                  {new Date(followUpDate).toLocaleDateString()}
                </StyledAlertBadge>
              </StyledStageRow>
            );
          })}
          {overdueLeads.length === 0 && <StyledSubStat>All caught up</StyledSubStat>}
        </div>
      </StyledPanel>

      {/* Panel 8: Today's activity summary */}
      <StyledPanel>
        <StyledPanelTitle>Today</StyledPanelTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <StyledStageRow>
            <StyledStageLabel>Due today</StyledStageLabel>
            <StyledStageCount>
              {leads.filter((l: { followUpDate: string }) => {
                const d = new Date(l.followUpDate);
                const today = new Date();
                return d.toDateString() === today.toDateString();
              }).length}
            </StyledStageCount>
          </StyledStageRow>
          <StyledStageRow>
            <StyledStageLabel>Overdue</StyledStageLabel>
            <StyledStageCount>{overdueLeads.length}</StyledStageCount>
          </StyledStageRow>
          <StyledStageRow>
            <StyledStageLabel>Total pending</StyledStageLabel>
            <StyledStageCount>{followUpTotal}</StyledStageCount>
          </StyledStageRow>
        </div>
      </StyledPanel>
    </StyledDashboard>
  );
};
