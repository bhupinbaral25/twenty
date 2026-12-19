import { type ActorMetadata } from 'twenty-shared/types';

import { BaseWorkspaceEntity } from 'src/engine/twenty-orm/base.workspace-entity';
import { type EntityRelation } from 'src/engine/workspace-manager/workspace-migration/types/entity-relation.interface';
import { type ImportBatchStatus } from 'src/modules/crm-leads/common/enums/import-batch-status.enum';
import { type PersonWorkspaceEntity } from 'src/modules/person/standard-objects/person.workspace-entity';

export class ImportBatchWorkspaceEntity extends BaseWorkspaceEntity {
  fileName: string;
  status: ImportBatchStatus;
  totalRows: number;
  importedRows: number;
  failedRows: number;
  errorLog: Record<string, unknown>[] | null;
  position: number;
  createdBy: ActorMetadata;
  updatedBy: ActorMetadata;
  persons: EntityRelation<PersonWorkspaceEntity[]>;
}
