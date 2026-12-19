import { useState, useRef, useCallback } from 'react';

type RecorderState = 'IDLE' | 'REQUESTING_PERMISSION' | 'RECORDING' | 'UPLOADING' | 'DONE' | 'ERROR';

type UseCallRecorderOptions = {
  callLogId: string;
  personId: string;
  onDone?: (recordingUrl: string) => void;
  onError?: (err: string) => void;
};

export const useCallRecorder = ({ callLogId, personId, onDone, onError }: UseCallRecorderOptions) => {
  const [state, setState] = useState<RecorderState>('IDLE');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const startTimeRef = useRef<number>(0);

  const start = useCallback(async () => {
    try {
      setState('REQUESTING_PERMISSION');
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      const recorder = new MediaRecorder(stream, { mimeType: 'audio/webm;codecs=opus' });
      mediaRecorderRef.current = recorder;
      chunksRef.current = [];
      startTimeRef.current = Date.now();

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      recorder.start(1000);
      setState('RECORDING');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Microphone access denied';
      setErrorMessage(msg);
      onError?.(msg);
      setState('ERROR');
    }
  }, [onError]);

  const stop = useCallback(async () => {
    const recorder = mediaRecorderRef.current;
    if (!recorder || recorder.state === 'inactive') return;

    return new Promise<void>((resolve) => {
      recorder.onstop = async () => {
        const durationSeconds = Math.round((Date.now() - startTimeRef.current) / 1000);
        const blob = new Blob(chunksRef.current, { type: 'audio/webm;codecs=opus' });

        setState('UPLOADING');

        try {
          const formData = new FormData();
          formData.append('audioBlob', blob, `recording-${callLogId}.webm`);
          formData.append('callLogId', callLogId);
          formData.append('personId', personId);
          formData.append('durationSeconds', String(durationSeconds));

          const res = await fetch('/api/recordings/upload', { method: 'POST', body: formData });
          if (!res.ok) throw new Error(`Upload failed: ${res.status}`);

          const { fileId } = await res.json() as { fileId: string };
          setState('DONE');
          onDone?.(`/api/recordings/${fileId}`);
        } catch (err) {
          const msg = err instanceof Error ? err.message : 'Upload failed';
          setErrorMessage(msg);
          onError?.(msg);
          setState('ERROR');
        }

        recorder.stream.getTracks().forEach((t) => t.stop());
        resolve();
      };

      recorder.stop();
    });
  }, [callLogId, personId, onDone, onError]);

  return { state, errorMessage, start, stop };
};
