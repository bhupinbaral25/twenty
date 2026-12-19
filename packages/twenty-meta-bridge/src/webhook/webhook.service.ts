import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import * as crypto from 'crypto';

interface MetaEntry {
  id: string;
  changes: Array<{ field: string; value: { leadgen_id: string; page_id: string; form_id: string; adgroup_id?: string; ad_id?: string } }>;
}

interface MetaWebhookBody {
  entry?: MetaEntry[];
}

@Injectable()
export class WebhookService {
  private readonly logger = new Logger(WebhookService.name);

  constructor(
    private readonly config: ConfigService,
    @InjectQueue('lead-ingestion') private readonly queue: Queue,
  ) {}

  verifyToken(token: string): boolean {
    return token === this.config.get<string>('meta.verifyToken');
  }

  validateSignature(rawBody: Buffer, signature: string): boolean {
    const appSecret = this.config.get<string>('meta.appSecret') ?? '';
    const expected = 'sha256=' + crypto.createHmac('sha256', appSecret).update(rawBody).digest('hex');
    try {
      return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature ?? ''));
    } catch {
      return false;
    }
  }

  async enqueueLeads(body: MetaWebhookBody): Promise<void> {
    const entries = body.entry ?? [];
    for (const entry of entries) {
      for (const change of entry.changes ?? []) {
        if (change.field === 'leadgen') {
          const val = change.value;
          await this.queue.add(
            'ingest-lead',
            {
              leadgenId: val.leadgen_id,
              pageId: val.page_id,
              formId: val.form_id,
              adId: val.ad_id ?? null,
              campaignId: val.adgroup_id ?? null,
            },
            { attempts: 3, backoff: { type: 'exponential', delay: 5000 }, removeOnComplete: 100 },
          );
          this.logger.log(`Enqueued lead ${val.leadgen_id}`);
        }
      }
    }
  }
}
