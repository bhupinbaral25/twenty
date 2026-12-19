import { type ActorMetadata } from 'twenty-shared/types';

import { BaseWorkspaceEntity } from 'src/engine/twenty-orm/base.workspace-entity';
import { type EntityRelation } from 'src/engine/workspace-manager/workspace-migration/types/entity-relation.interface';
import { type CampaignWorkspaceEntity } from 'src/modules/crm-leads/standard-objects/campaign.workspace-entity';

export class CampaignMetricsWorkspaceEntity extends BaseWorkspaceEntity {
  date: Date;
  impressions: number;
  clicks: number;
  leads: number;
  spendCents: number;
  costPerLeadCents: number | null;
  position: number;
  createdBy: ActorMetadata;
  updatedBy: ActorMetadata;
  campaign: EntityRelation<CampaignWorkspaceEntity> | null;
  campaignId: string | null;
}
