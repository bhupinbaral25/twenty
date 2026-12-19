import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Job } from 'bullmq';
import axios, { AxiosInstance } from 'axios';
import { applyMapping, ColumnMapping } from '../mapper/column-mapper';
import { DedupService, ConflictStrategy } from '../dedup/dedup.service';
import { parseXlsx } from '../parser/xlsx.parser';
import { parseCsv } from '../parser/csv.parser';
import * as path from 'path';

export type ImportJobData = {
  batchId: string;
  filePath: string;
  mapping: ColumnMapping;
  conflictStrategy: ConflictStrategy;
};

const BATCH_SIZE = 100;

@Processor('import')
export class ImportProcessor extends WorkerHost {
  private readonly logger = new Logger(ImportProcessor.name);
  private readonly client: AxiosInstance;

  constructor(
    private readonly config: ConfigService,
    private readonly dedupService: DedupService,
  ) {
    super();
    this.client = axios.create({
      baseURL: this.config.get('TWENTY_API_URL'),
      headers: { Authorization: `Bearer ${this.config.get('TWENTY_API_KEY')}` },
    });
  }

  async process(job: Job<ImportJobData>): Promise<void> {
    const { batchId, filePath, mapping, conflictStrategy } = job.data;

    try {
      await this.updateBatchStatus(batchId, 'PROCESSING');

      const ext = path.extname(filePath).toLowerCase();
      const { rows } = ext === '.csv'
        ? parseCsv(filePath)
        : await parseXlsx(filePath);

      let imported = 0;
      let failed = 0;
      const errors: Array<{ row: number; error: string }> = [];

      for (let i = 0; i < rows.length; i += BATCH_SIZE) {
        const chunk = rows.slice(i, i + BATCH_SIZE);

        for (let j = 0; j < chunk.length; j++) {
          const rowIndex = i + j + 2;
          const raw = chunk[j];
          const mapped = applyMapping(raw, mapping);

          if (!mapped.phone && !mapped.email) {
            errors.push({ row: rowIndex, error: 'Missing phone and email' });
            failed++;
            continue;
          }

          try {
            const existingId = await this.dedupService.findExisting(mapped.phone, mapped.email);

            if (existingId && conflictStrategy === 'SKIP') {
              continue;
            }

            if (existingId && conflictStrategy === 'MERGE') {
              await this.dedupService.mergeFields(existingId, mapped);
              imported++;
              continue;
            }

            const nameFields = {
              firstName: mapped.firstName ?? '',
              lastName: mapped.lastName ?? '',
            };

            const person = await this.client.post('/rest/people', {
              name: nameFields,
              phones: mapped.phone ? { primaryPhoneNumber: mapped.phone, primaryPhoneCountryCode: '+1', additionalPhones: null } : undefined,
              emails: mapped.email ? { primaryEmail: mapped.email, additionalEmails: null } : undefined,
              city: mapped.city,
              jobTitle: mapped.jobTitle,
              leadStage: 'NEW',
            });

            const personId: string = person.data?.data?.createPerson?.id;

            if (personId) {
              await this.client.post('/rest/leadSources', {
                platform: 'BULK_UPLOAD',
                importBatchId: batchId,
                person: { connect: { id: personId } },
              });
            }

            imported++;
          } catch (err) {
            const message = err instanceof Error ? err.message : String(err);
            errors.push({ row: rowIndex, error: message });
            failed++;
            this.logger.error(`Row ${rowIndex} failed: ${message}`);
          }
        }
      }

      await this.updateBatchComplete(batchId, rows.length, imported, failed, errors);
    } catch (err) {
      this.logger.error(`Import job ${batchId} failed`, err);
      await this.updateBatchStatus(batchId, 'FAILED');
    }
  }

  private async updateBatchStatus(batchId: string, status: string): Promise<void> {
    await this.client.patch(`/rest/importBatches/${batchId}`, { status }).catch(() => null);
  }

  private async updateBatchComplete(
    batchId: string,
    totalRows: number,
    importedRows: number,
    failedRows: number,
    errors: Array<{ row: number; error: string }>,
  ): Promise<void> {
    await this.client.patch(`/rest/importBatches/${batchId}`, {
      status: failedRows > 0 && importedRows === 0 ? 'FAILED' : 'COMPLETED',
      totalRows,
      importedRows,
      failedRows,
      errorLog: errors.length > 0 ? errors : null,
    }).catch(() => null);
  }
}
