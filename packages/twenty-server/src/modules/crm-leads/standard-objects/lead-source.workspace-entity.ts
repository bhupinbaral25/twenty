import { type ActorMetadata } from 'twenty-shared/types';

import { BaseWorkspaceEntity } from 'src/engine/twenty-orm/base.workspace-entity';
import { type EntityRelation } from 'src/engine/workspace-manager/workspace-migration/types/entity-relation.interface';
import { type LeadSourcePlatform } from 'src/modules/crm-leads/common/enums/lead-source-platform.enum';
import { type CallLogWorkspaceEntity } from 'src/modules/crm-leads/standard-objects/call-log.workspace-entity';
import { type CampaignWorkspaceEntity } from 'src/modules/crm-leads/standard-objects/campaign.workspace-entity';
import { type PersonWorkspaceEntity } from 'src/modules/person/standard-objects/person.workspace-entity';

export class LeadSourceWorkspaceEntity extends BaseWorkspaceEntity {
  platform: LeadSourcePlatform;
  name: string;
  isActive: boolean;
  credentials: Record<string, unknown> | null;
  position: number;
  searchVector: string;
  createdBy: ActorMetadata;
  updatedBy: ActorMetadata;
  callLogs: EntityRelation<CallLogWorkspaceEntity[]>;
  campaigns: EntityRelation<CampaignWorkspaceEntity[]>;
  persons: EntityRelation<PersonWorkspaceEntity[]>;
}
