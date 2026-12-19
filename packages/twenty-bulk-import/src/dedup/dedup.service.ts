import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios, { AxiosInstance } from 'axios';

export type ConflictStrategy = 'SKIP' | 'MERGE' | 'CREATE_ANYWAY';

@Injectable()
export class DedupService {
  private readonly logger = new Logger(DedupService.name);
  private readonly client: AxiosInstance;

  constructor(private readonly config: ConfigService) {
    this.client = axios.create({
      baseURL: this.config.get('TWENTY_API_URL'),
      headers: { Authorization: `Bearer ${this.config.get('TWENTY_API_KEY')}` },
    });
  }

  async findExisting(phone?: string, email?: string): Promise<string | null> {
    try {
      if (phone) {
        const res = await this.client.get('/rest/people', {
          params: { filter: `phone[eq]=${phone}`, limit: 1 },
        });
        if (res.data?.data?.people?.edges?.length > 0) {
          return res.data.data.people.edges[0].node.id as string;
        }
      }

      if (email) {
        const res = await this.client.get('/rest/people', {
          params: { filter: `email[like]=${email.toLowerCase()}`, limit: 1 },
        });
        if (res.data?.data?.people?.edges?.length > 0) {
          return res.data.data.people.edges[0].node.id as string;
        }
      }

      return null;
    } catch (err) {
      this.logger.error('Dedup lookup failed', err);
      return null;
    }
  }

  async mergeFields(personId: string, fields: Record<string, string>): Promise<void> {
    await this.client.patch(`/rest/people/${personId}`, fields);
  }
}
