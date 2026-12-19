import { type ActorMetadata } from 'twenty-shared/types';

import { BaseWorkspaceEntity } from 'src/engine/twenty-orm/base.workspace-entity';
import { type EntityRelation } from 'src/engine/workspace-manager/workspace-migration/types/entity-relation.interface';
import { type CallLogDirection } from 'src/modules/crm-leads/common/enums/call-log-direction.enum';
import { type CallLogStatus } from 'src/modules/crm-leads/common/enums/call-log-status.enum';
import { type LeadSourceWorkspaceEntity } from 'src/modules/crm-leads/standard-objects/lead-source.workspace-entity';
import { type PersonWorkspaceEntity } from 'src/modules/person/standard-objects/person.workspace-entity';
import { type WorkspaceMemberWorkspaceEntity } from 'src/modules/workspace-member/standard-objects/workspace-member.workspace-entity';

export class CallLogWorkspaceEntity extends BaseWorkspaceEntity {
  status: CallLogStatus;
  direction: CallLogDirection;
  durationSeconds: number | null;
  recordingUrl: string | null;
  transcriptUrl: string | null;
  transcriptText: string | null;
  notes: string | null;
  calledAt: Date | null;
  position: number;
  searchVector: string;
  createdBy: ActorMetadata;
  updatedBy: ActorMetadata;
  person: EntityRelation<PersonWorkspaceEntity> | null;
  personId: string | null;
  leadSource: EntityRelation<LeadSourceWorkspaceEntity> | null;
  leadSourceId: string | null;
  assignedTo: EntityRelation<WorkspaceMemberWorkspaceEntity> | null;
  assignedToId: string | null;
}
