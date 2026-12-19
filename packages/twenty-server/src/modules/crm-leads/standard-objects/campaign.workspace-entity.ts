import { type ActorMetadata } from 'twenty-shared/types';

import { BaseWorkspaceEntity } from 'src/engine/twenty-orm/base.workspace-entity';
import { type EntityRelation } from 'src/engine/workspace-manager/workspace-migration/types/entity-relation.interface';
import { type CampaignStatus } from 'src/modules/crm-leads/common/enums/campaign-status.enum';
import { type CampaignMetricsWorkspaceEntity } from 'src/modules/crm-leads/standard-objects/campaign-metrics.workspace-entity';
import { type LeadSourceWorkspaceEntity } from 'src/modules/crm-leads/standard-objects/lead-source.workspace-entity';

export class CampaignWorkspaceEntity extends BaseWorkspaceEntity {
  name: string;
  metaCampaignId: string | null;
  status: CampaignStatus;
  objective: string | null;
  budgetCents: number | null;
  startDate: Date | null;
  endDate: Date | null;
  position: number;
  searchVector: string;
  createdBy: ActorMetadata;
  updatedBy: ActorMetadata;
  leadSource: EntityRelation<LeadSourceWorkspaceEntity> | null;
  leadSourceId: string | null;
  campaignMetrics: EntityRelation<CampaignMetricsWorkspaceEntity[]>;
}
