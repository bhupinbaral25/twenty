import { parse } from 'csv-parse/sync';
import { readFileSync } from 'fs';

export type ParsedRow = Record<string, string>;

export function parseCsv(filePath: string): { headers: string[]; rows: ParsedRow[] } {
  const content = readFileSync(filePath, 'utf8');
  const records: ParsedRow[] = parse(content, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  });

  const headers = records.length > 0 ? Object.keys(records[0]) : [];

  return { headers, rows: records };
}
