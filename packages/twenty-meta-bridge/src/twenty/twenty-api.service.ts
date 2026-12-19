import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios, { AxiosInstance } from 'axios';

interface PersonInput {
  name?: { firstName?: string; lastName?: string };
  phones?: { primaryPhoneNumber?: string; primaryPhoneCountryCode?: string };
  emails?: { primaryEmail?: string };
  metaLeadId?: string;
  leadStage?: string;
}

interface LeadSourceInput {
  platform: string;
  name: string;
  isActive: boolean;
  personId: string;
  metaFormId?: string;
  metaPageId?: string;
  metaAdId?: string | null;
  metaCampaignId?: string | null;
}

interface CreatedRecord {
  id: string;
}

@Injectable()
export class TwentyApiService {
  private readonly logger = new Logger(TwentyApiService.name);
  private readonly client: AxiosInstance;

  constructor(private readonly config: ConfigService) {
    const baseURL = config.get<string>('meta.twentyApiUrl');
    const apiKey = config.get<string>('meta.twentyApiKey');
    this.client = axios.create({
      baseURL,
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    });
  }

  async createPerson(data: PersonInput): Promise<CreatedRecord> {
    const resp = await this.client.post<CreatedRecord>('/rest/people', {
      name: data.name,
      phones: data.phones,
      emails: data.emails,
      leadStage: data.leadStage ?? 'NEW',
    });
    return resp.data;
  }

  async createLeadSource(data: LeadSourceInput): Promise<CreatedRecord> {
    const resp = await this.client.post<CreatedRecord>('/rest/leadSources', {
      platform: data.platform,
      name: data.name,
      isActive: data.isActive,
      persons: { connect: [{ id: data.personId }] },
    });
    return resp.data;
  }

  async createCampaignMetrics(data: Record<string, unknown>): Promise<CreatedRecord> {
    const resp = await this.client.post<CreatedRecord>('/rest/campaignMetrics', data);
    return resp.data;
  }

  async upsertCampaign(metaCampaignId: string, data: Record<string, unknown>): Promise<CreatedRecord> {
    const searchResp = await this.client.get<{ data: { edges: Array<{ node: CreatedRecord }> } }>(
      '/rest/campaigns',
      { params: { filter: JSON.stringify({ metaCampaignId: { eq: metaCampaignId } }), limit: 1 } },
    );
    const existing = searchResp.data?.data?.edges?.[0]?.node;
    if (existing) {
      await this.client.patch(`/rest/campaigns/${existing.id}`, data);
      return existing;
    }
    const resp = await this.client.post<CreatedRecord>('/rest/campaigns', { ...data, metaCampaignId });
    return resp.data;
  }
}
