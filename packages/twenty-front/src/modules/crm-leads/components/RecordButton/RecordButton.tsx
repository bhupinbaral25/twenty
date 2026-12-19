import styled from '@emotion/styled';
import { useCallRecorder } from '../../hooks/useCallRecorder';

type RecordButtonProps = {
  callLogId: string;
  personId: string;
  onRecordingDone?: (url: string) => void;
};

const StyledButton = styled.button<{ recording: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-size: ${({ theme }) => theme.font.size.sm};
  font-weight: ${({ theme }) => theme.font.weight.semiBold};
  background: ${({ recording, theme }) =>
    recording ? theme.color.red : theme.color.blue};
  color: white;
  transition: background 0.2s ease;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const StyledDot = styled.span<{ recording: boolean }>`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: white;
  animation: ${({ recording }) => (recording ? 'pulse 1s infinite' : 'none')};

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.3; }
  }
`;

const STATE_LABELS: Record<string, string> = {
  IDLE: 'Start Recording',
  REQUESTING_PERMISSION: 'Requesting mic...',
  RECORDING: 'Stop Recording',
  UPLOADING: 'Uploading...',
  DONE: 'Recording saved',
  ERROR: 'Retry',
};

export const RecordButton = ({ callLogId, personId, onRecordingDone }: RecordButtonProps) => {
  const { state, errorMessage, start, stop } = useCallRecorder({
    callLogId,
    personId,
    onDone: onRecordingDone,
  });

  const isRecording = state === 'RECORDING';
  const isDisabled = state === 'REQUESTING_PERMISSION' || state === 'UPLOADING' || state === 'DONE';

  const handleClick = () => {
    if (isRecording) {
      stop();
    } else {
      start();
    }
  };

  return (
    <div>
      <StyledButton
        recording={isRecording}
        disabled={isDisabled}
        onClick={handleClick}
        title={errorMessage ?? undefined}
      >
        <StyledDot recording={isRecording} />
        {STATE_LABELS[state] ?? state}
      </StyledButton>
      {state === 'ERROR' && errorMessage && (
        <div style={{ color: 'red', fontSize: 12, marginTop: 4 }}>{errorMessage}</div>
      )}
    </div>
  );
};
