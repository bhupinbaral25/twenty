import styled from '@emotion/styled';
import { useQuery, useMutation } from '@apollo/client';
import { useState } from 'react';
import { GET_CALL_LOGS_FOR_PERSON } from '../../graphql/callLog.queries';
import { SET_FOLLOW_UP, UPDATE_LEAD_STAGE } from '../../graphql/person-leads.queries';
import { CREATE_CALL_LOG } from '../../graphql/callLog.queries';
import { CallLogCard } from '../CallLogCard/CallLogCard';

type LeadRecordProps = {
  personId: string;
  staffId: string;
};

const StyledSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px;
`;

const StyledTitle = styled.h3`
  font-size: ${({ theme }) => theme.font.size.md};
  font-weight: ${({ theme }) => theme.font.weight.semiBold};
  color: ${({ theme }) => theme.font.color.primary};
  margin: 0;
`;

const StyledRow = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

const StyledSelect = styled.select`
  border: 1px solid ${({ theme }) => theme.border.color.medium};
  border-radius: 6px;
  padding: 6px 10px;
  font-size: ${({ theme }) => theme.font.size.sm};
  background: ${({ theme }) => theme.background.primary};
  color: ${({ theme }) => theme.font.color.primary};
`;

const StyledButton = styled.button<{ primary?: boolean }>`
  padding: 6px 14px;
  border-radius: 6px;
  border: ${({ primary, theme }) => primary ? 'none' : `1px solid ${theme.border.color.medium}`};
  background: ${({ primary, theme }) => primary ? theme.color.blue : theme.background.secondary};
  color: ${({ primary }) => primary ? 'white' : 'inherit'};
  font-size: ${({ theme }) => theme.font.size.sm};
  cursor: pointer;
`;

const STAGES = ['NEW', 'CONTACTED', 'QUALIFIED', 'CONVERTED', 'LOST'];

export const LeadRecord = ({ personId, staffId }: LeadRecordProps) => {
  const [newCallLogId, setNewCallLogId] = useState<string | null>(null);
  const [followUpDate, setFollowUpDate] = useState('');

  const { data, refetch } = useQuery(GET_CALL_LOGS_FOR_PERSON, { variables: { personId } });
  const [createCallLog, { loading: creating }] = useMutation(CREATE_CALL_LOG);
  const [updateStage] = useMutation(UPDATE_LEAD_STAGE);
  const [setFollowUp] = useMutation(SET_FOLLOW_UP);

  const callLogs = data?.callLogs?.edges?.map((e: { node: unknown }) => e.node) ?? [];

  const handleLogCall = async () => {
    const res = await createCallLog({ variables: { personId, staffId } });
    const id: string = res.data?.createCallLog?.id;
    if (id) {
      setNewCallLogId(id);
      refetch();
    }
  };

  const handleStageChange = (stage: string) => {
    updateStage({ variables: { personId, stage } });
  };

  const handleSetFollowUp = () => {
    if (!followUpDate) return;
    setFollowUp({ variables: { personId, date: new Date(followUpDate).toISOString() } });
  };

  return (
    <StyledSection>
      <StyledTitle>Lead Actions</StyledTitle>

      <StyledRow>
        <label>Stage:</label>
        <StyledSelect onChange={(e) => handleStageChange(e.target.value)}>
          {STAGES.map((s) => <option key={s} value={s}>{s}</option>)}
        </StyledSelect>
      </StyledRow>

      <StyledRow>
        <label>Follow-up:</label>
        <input
          type="date"
          value={followUpDate}
          onChange={(e) => setFollowUpDate(e.target.value)}
          style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid #ccc' }}
        />
        <StyledButton primary onClick={handleSetFollowUp}>Set</StyledButton>
      </StyledRow>

      <StyledRow>
        <StyledButton primary onClick={handleLogCall} disabled={creating}>
          {creating ? 'Creating...' : 'Log Call'}
        </StyledButton>
      </StyledRow>

      {newCallLogId && (
        <CallLogCard
          callLog={{
            id: newCallLogId,
            calledAt: new Date().toISOString(),
            outcome: null,
            notes: null,
            durationSeconds: null,
            recordingUrl: null,
            transcription: null,
            transcriptionStatus: 'PENDING',
            assignedMember: null,
          }}
          personId={personId}
          editable
        />
      )}

      <StyledTitle>Call History</StyledTitle>
      {callLogs.length === 0 && <div>No calls logged yet.</div>}
      {callLogs.map((log: Parameters<typeof CallLogCard>[0]['callLog']) => (
        <CallLogCard key={log.id} callLog={log} personId={personId} />
      ))}
    </StyledSection>
  );
};
