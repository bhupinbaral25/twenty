import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import axios, { AxiosInstance } from 'axios';
import { autoDetectMapping, ColumnMapping } from '../mapper/column-mapper';
import { parseXlsx } from '../parser/xlsx.parser';
import { parseCsv } from '../parser/csv.parser';
import * as path from 'path';

@Injectable()
export class ImportService {
  private readonly logger = new Logger(ImportService.name);
  private readonly client: AxiosInstance;

  constructor(
    private readonly config: ConfigService,
    @InjectQueue('import') private readonly importQueue: Queue,
  ) {
    this.client = axios.create({
      baseURL: this.config.get('TWENTY_API_URL'),
      headers: { Authorization: `Bearer ${this.config.get('TWENTY_API_KEY')}` },
    });
  }

  async preview(filePath: string): Promise<{ headers: string[]; rows: Record<string, string>[]; detectedMapping: ColumnMapping }> {
    const ext = path.extname(filePath).toLowerCase();
    const { headers, rows } = ext === '.csv'
      ? parseCsv(filePath)
      : await parseXlsx(filePath);

    return {
      headers,
      rows: rows.slice(0, 20),
      detectedMapping: autoDetectMapping(headers),
    };
  }

  async startImport(
    filePath: string,
    fileName: string,
    mapping: ColumnMapping,
    conflictStrategy: 'SKIP' | 'MERGE' | 'CREATE_ANYWAY',
  ): Promise<string> {
    const ext = path.extname(filePath).toLowerCase();
    const { rows } = ext === '.csv'
      ? parseCsv(filePath)
      : await parseXlsx(filePath);

    const batchRes = await this.client.post('/rest/importBatches', {
      fileName,
      status: 'PENDING',
      totalRows: rows.length,
      importedRows: 0,
      failedRows: 0,
    });

    const batchId: string = batchRes.data?.data?.createImportBatch?.id;

    await this.importQueue.add('process-import', {
      batchId,
      filePath,
      mapping,
      conflictStrategy,
    }, { attempts: 3, backoff: { type: 'exponential', delay: 5000 } });

    return batchId;
  }

  async getBatch(batchId: string): Promise<Record<string, unknown>> {
    const res = await this.client.get(`/rest/importBatches/${batchId}`);
    return res.data?.data?.importBatch ?? null;
  }

  async listBatches(): Promise<Record<string, unknown>[]> {
    const res = await this.client.get('/rest/importBatches', {
      params: { orderBy: 'createdAt[DescNullsLast]', limit: 50 },
    });
    return res.data?.data?.importBatches?.edges?.map((e: { node: unknown }) => e.node) ?? [];
  }
}
