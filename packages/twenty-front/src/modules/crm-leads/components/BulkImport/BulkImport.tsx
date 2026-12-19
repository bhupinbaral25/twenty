import styled from '@emotion/styled';
import { useState, useCallback } from 'react';

type ColumnMapping = Record<string, string>;
type ConflictStrategy = 'SKIP' | 'MERGE' | 'CREATE_ANYWAY';

type PreviewData = {
  filePath: string;
  fileName: string;
  headers: string[];
  rows: Record<string, string>[];
  detectedMapping: ColumnMapping;
};

const TWENTY_FIELDS = ['firstName', 'lastName', 'email', 'phone', 'city', 'company', 'jobTitle'];

const StyledContainer = styled.div`
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 900px;
`;

const StyledDropZone = styled.div<{ isDragging: boolean }>`
  border: 2px dashed ${({ isDragging, theme }) =>
    isDragging ? theme.color.blue : theme.border.color.medium};
  border-radius: 8px;
  padding: 40px;
  text-align: center;
  cursor: pointer;
  transition: border-color 0.2s;
  background: ${({ isDragging, theme }) =>
    isDragging ? theme.color.blue10 : theme.background.secondary};
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: ${({ theme }) => theme.font.size.sm};
`;

const StyledTh = styled.th`
  text-align: left;
  padding: 8px 12px;
  background: ${({ theme }) => theme.background.tertiary};
  border-bottom: 1px solid ${({ theme }) => theme.border.color.medium};
  font-weight: ${({ theme }) => theme.font.weight.semiBold};
  color: ${({ theme }) => theme.font.color.secondary};
`;

const StyledTd = styled.td`
  padding: 8px 12px;
  border-bottom: 1px solid ${({ theme }) => theme.border.color.light};
  color: ${({ theme }) => theme.font.color.primary};
`;

const StyledSelect = styled.select`
  font-size: ${({ theme }) => theme.font.size.sm};
  border: 1px solid ${({ theme }) => theme.border.color.medium};
  border-radius: 4px;
  padding: 4px 8px;
  background: ${({ theme }) => theme.background.primary};
  color: ${({ theme }) => theme.font.color.primary};
`;

const StyledButton = styled.button<{ primary?: boolean }>`
  padding: 8px 20px;
  border-radius: 6px;
  border: ${({ primary, theme }) => primary ? 'none' : `1px solid ${theme.border.color.medium}`};
  background: ${({ primary, theme }) => primary ? theme.color.blue : theme.background.secondary};
  color: ${({ primary }) => primary ? 'white' : 'inherit'};
  font-size: ${({ theme }) => theme.font.size.sm};
  font-weight: ${({ theme }) => theme.font.weight.semiBold};
  cursor: pointer;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const StyledProgress = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  background: ${({ theme }) => theme.background.secondary};
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.border.color.medium};
`;

export const BulkImport = () => {
  const [preview, setPreview] = useState<PreviewData | null>(null);
  const [mapping, setMapping] = useState<ColumnMapping>({});
  const [conflictStrategy, setConflictStrategy] = useState<ConflictStrategy>('SKIP');
  const [batchId, setBatchId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadFile = useCallback(async (file: File) => {
    setUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/import/upload', { method: 'POST', body: formData });
      if (!res.ok) throw new Error(`Upload failed: ${res.status}`);
      const data = await res.json() as PreviewData;
      setPreview(data);
      setMapping(data.detectedMapping);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) uploadFile(file);
  }, [uploadFile]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) uploadFile(file);
  };

  const handleConfirm = async () => {
    if (!preview) return;
    setUploading(true);
    try {
      const res = await fetch('/api/import/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filePath: preview.filePath,
          fileName: preview.fileName,
          mapping,
          conflictStrategy,
        }),
      });
      const data = await res.json() as { batchId: string };
      setBatchId(data.batchId);
      setPreview(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Confirm failed');
    } finally {
      setUploading(false);
    }
  };

  if (batchId) {
    return (
      <StyledProgress>
        <div>Import started. Batch ID: <strong>{batchId}</strong></div>
        <div>Check import history for progress.</div>
        <StyledButton onClick={() => { setBatchId(null); setPreview(null); }}>
          Import Another
        </StyledButton>
      </StyledProgress>
    );
  }

  return (
    <StyledContainer>
      {!preview && (
        <StyledDropZone
          isDragging={isDragging}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => document.getElementById('bulk-file-input')?.click()}
        >
          <input
            id="bulk-file-input"
            type="file"
            accept=".xlsx,.xls,.csv"
            style={{ display: 'none' }}
            onChange={handleFileInput}
          />
          {uploading ? 'Uploading...' : 'Drop .xlsx or .csv here, or click to browse'}
        </StyledDropZone>
      )}

      {error && <div style={{ color: 'red' }}>{error}</div>}

      {preview && (
        <>
          <div>
            <strong>{preview.fileName}</strong> — {preview.rows.length} preview rows (up to 20 shown)
          </div>

          <div>
            <strong>Column Mapping</strong>
            <StyledTable>
              <thead>
                <tr>
                  <StyledTh>File Column</StyledTh>
                  <StyledTh>Maps to</StyledTh>
                </tr>
              </thead>
              <tbody>
                {preview.headers.map((header) => (
                  <tr key={header}>
                    <StyledTd>{header}</StyledTd>
                    <StyledTd>
                      <StyledSelect
                        value={mapping[header] ?? ''}
                        onChange={(e) => setMapping({ ...mapping, [header]: e.target.value })}
                      >
                        <option value="">— skip —</option>
                        {TWENTY_FIELDS.map((f) => <option key={f} value={f}>{f}</option>)}
                      </StyledSelect>
                    </StyledTd>
                  </tr>
                ))}
              </tbody>
            </StyledTable>
          </div>

          <div>
            <strong>Conflict Strategy</strong>
            <div style={{ marginTop: 8, display: 'flex', gap: 12 }}>
              {(['SKIP', 'MERGE', 'CREATE_ANYWAY'] as ConflictStrategy[]).map((s) => (
                <label key={s} style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="conflict"
                    value={s}
                    checked={conflictStrategy === s}
                    onChange={() => setConflictStrategy(s)}
                  />
                  {s.replace('_', ' ')}
                </label>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <StyledButton primary onClick={handleConfirm} disabled={uploading}>
              {uploading ? 'Starting...' : 'Start Import'}
            </StyledButton>
            <StyledButton onClick={() => setPreview(null)}>Cancel</StyledButton>
          </div>
        </>
      )}
    </StyledContainer>
  );
};
