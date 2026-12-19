import { type ActorMetadata } from 'twenty-shared/types';

import { BaseWorkspaceEntity } from 'src/engine/twenty-orm/base.workspace-entity';
import { type EntityRelation } from 'src/engine/workspace-manager/workspace-migration/types/entity-relation.interface';
import { type LeadStage } from 'src/modules/crm-leads/common/enums/lead-stage.enum';
import { type PersonWorkspaceEntity } from 'src/modules/person/standard-objects/person.workspace-entity';
import { type WorkspaceMemberWorkspaceEntity } from 'src/modules/workspace-member/standard-objects/workspace-member.workspace-entity';

export class LeadStageHistoryWorkspaceEntity extends BaseWorkspaceEntity {
  stageFrom: LeadStage | null;
  stageTo: LeadStage;
  reason: string | null;
  position: number;
  createdBy: ActorMetadata;
  updatedBy: ActorMetadata;
  person: EntityRelation<PersonWorkspaceEntity> | null;
  personId: string | null;
  changedBy: EntityRelation<WorkspaceMemberWorkspaceEntity> | null;
  changedById: string | null;
}
