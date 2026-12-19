import * as ExcelJS from 'exceljs';

export type ParsedRow = Record<string, string>;

export async function parseXlsx(filePath: string): Promise<{ headers: string[]; rows: ParsedRow[] }> {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(filePath);

  const sheet = workbook.worksheets[0];
  const headers: string[] = [];
  const rows: ParsedRow[] = [];

  sheet.eachRow((row, rowIndex) => {
    if (rowIndex === 1) {
      row.eachCell((cell) => {
        headers.push(String(cell.value ?? ''));
      });
      return;
    }

    const record: ParsedRow = {};
    row.eachCell({ includeEmpty: true }, (cell, colIndex) => {
      const header = headers[colIndex - 1] ?? `col${colIndex}`;
      record[header] = String(cell.value ?? '');
    });
    rows.push(record);
  });

  return { headers, rows };
}
