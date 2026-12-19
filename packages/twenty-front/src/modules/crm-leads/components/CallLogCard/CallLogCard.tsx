import styled from '@emotion/styled';
import { useMutation } from '@apollo/client';
import { UPDATE_CALL_LOG } from '../../graphql/callLog.queries';
import { RecordButton } from '../RecordButton/RecordButton';
import { useState } from 'react';

type CallLog = {
  id: string;
  calledAt: string;
  outcome: string | null;
  notes: string | null;
  durationSeconds: number | null;
  recordingUrl: string | null;
  transcription: string | null;
  transcriptionStatus: string | null;
  assignedMember: { name: { firstName: string; lastName: string } } | null;
};

type CallLogCardProps = {
  callLog: CallLog;
  personId: string;
  editable?: boolean;
};

const StyledCard = styled.div`
  border: 1px solid ${({ theme }) => theme.border.color.medium};
  border-radius: 8px;
  padding: 16px;
  background: ${({ theme }) => theme.background.secondary};
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const StyledRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const StyledLabel = styled.span`
  font-size: ${({ theme }) => theme.font.size.xs};
  color: ${({ theme }) => theme.font.color.tertiary};
  font-weight: ${({ theme }) => theme.font.weight.semiBold};
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const StyledValue = styled.span`
  font-size: ${({ theme }) => theme.font.size.sm};
  color: ${({ theme }) => theme.font.color.primary};
`;

const StyledTextarea = styled.textarea`
  width: 100%;
  min-height: 80px;
  border: 1px solid ${({ theme }) => theme.border.color.medium};
  border-radius: 6px;
  padding: 8px;
  font-size: ${({ theme }) => theme.font.size.sm};
  resize: vertical;
  background: ${({ theme }) => theme.background.primary};
  color: ${({ theme }) => theme.font.color.primary};
`;

const StyledSelect = styled.select`
  border: 1px solid ${({ theme }) => theme.border.color.medium};
  border-radius: 6px;
  padding: 6px 8px;
  font-size: ${({ theme }) => theme.font.size.sm};
  background: ${({ theme }) => theme.background.primary};
  color: ${({ theme }) => theme.font.color.primary};
`;

const OUTCOMES = ['CONNECTED', 'NO_ANSWER', 'LEFT_VOICEMAIL', 'WRONG_NUMBER', 'CALLBACK_REQUESTED'];

export const CallLogCard = ({ callLog, personId, editable = false }: CallLogCardProps) => {
  const [notes, setNotes] = useState(callLog.notes ?? '');
  const [outcome, setOutcome] = useState(callLog.outcome ?? '');
  const [updateCallLog, { loading }] = useMutation(UPDATE_CALL_LOG);

  const handleSave = () => {
    updateCallLog({ variables: { id: callLog.id, data: { notes, outcome } } });
  };

  const handleRecordingDone = (recordingUrl: string) => {
    updateCallLog({ variables: { id: callLog.id, data: { recordingUrl } } });
  };

  const formatDuration = (sec: number | null) => {
    if (!sec) return '—';
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  return (
    <StyledCard>
      <StyledRow>
        <div>
          <StyledLabel>Called at</StyledLabel>
          <StyledValue style={{ marginLeft: 8 }}>
            {new Date(callLog.calledAt).toLocaleString()}
          </StyledValue>
        </div>
        <div>
          <StyledLabel>Duration</StyledLabel>
          <StyledValue style={{ marginLeft: 8 }}>
            {formatDuration(callLog.durationSeconds)}
          </StyledValue>
        </div>
        {callLog.assignedMember && (
          <StyledValue>
            {callLog.assignedMember.name.firstName} {callLog.assignedMember.name.lastName}
          </StyledValue>
        )}
      </StyledRow>

      {editable && (
        <StyledRow>
          <StyledLabel>Outcome</StyledLabel>
          <StyledSelect value={outcome} onChange={(e) => setOutcome(e.target.value)}>
            <option value="">— select —</option>
            {OUTCOMES.map((o) => <option key={o} value={o}>{o.replace(/_/g, ' ')}</option>)}
          </StyledSelect>
        </StyledRow>
      )}

      {!editable && callLog.outcome && (
        <StyledRow>
          <StyledLabel>Outcome</StyledLabel>
          <StyledValue>{callLog.outcome.replace(/_/g, ' ')}</StyledValue>
        </StyledRow>
      )}

      {editable && (
        <>
          <StyledTextarea
            placeholder="Notes..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
          <StyledRow>
            <RecordButton
              callLogId={callLog.id}
              personId={personId}
              onRecordingDone={handleRecordingDone}
            />
            <button onClick={handleSave} disabled={loading}>
              {loading ? 'Saving...' : 'Save'}
            </button>
          </StyledRow>
        </>
      )}

      {callLog.recordingUrl && (
        <div>
          <StyledLabel>Recording</StyledLabel>
          <audio controls src={callLog.recordingUrl} style={{ width: '100%', marginTop: 8 }} />
        </div>
      )}

      {callLog.transcription && (
        <div>
          <StyledLabel>Transcription</StyledLabel>
          <div style={{ marginTop: 4, fontSize: 13, color: 'inherit' }}>{callLog.transcription}</div>
        </div>
      )}

      {callLog.transcriptionStatus === 'PENDING' && (
        <StyledValue style={{ fontStyle: 'italic' }}>Transcription in progress...</StyledValue>
      )}
    </StyledCard>
  );
};
