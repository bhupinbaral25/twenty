import { msg } from '@lingui/core/macro';
import {
  DateDisplayFormat,
  FieldMetadataType,
  RelationType,
} from 'twenty-shared/types';

import { type FlatFieldMetadata } from 'src/engine/metadata-modules/flat-field-metadata/types/flat-field-metadata.type';
import { type AllStandardObjectFieldName } from 'src/engine/workspace-manager/twenty-standard-application/types/all-standard-object-field-name.type';
import {
  type CreateStandardFieldArgs,
  createStandardFieldFlatMetadata,
} from 'src/engine/workspace-manager/twenty-standard-application/utils/field-metadata/create-standard-field-flat-metadata.util';
import { createStandardRelationFieldFlatMetadata } from 'src/engine/workspace-manager/twenty-standard-application/utils/field-metadata/create-standard-relation-field-flat-metadata.util';
import { i18nLabel } from 'src/engine/workspace-manager/twenty-standard-application/utils/i18n-label.util';
import { ImportBatchStatus } from 'src/modules/crm-leads/common/enums/import-batch-status.enum';

export const buildImportBatchStandardFlatFieldMetadatas = ({
  now,
  objectName,
  workspaceId,
  standardObjectMetadataRelatedEntityIds,
  dependencyFlatEntityMaps,
  twentyStandardApplicationId,
}: Omit<
  CreateStandardFieldArgs<'importBatch', FieldMetadataType>,
  'context'
>): Record<AllStandardObjectFieldName<'importBatch'>, FlatFieldMetadata> => ({
  id: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'id', type: FieldMetadataType.UUID, label: i18nLabel(msg`Id`), description: i18nLabel(msg`Id`), icon: 'Icon123', isSystem: true, isNullable: false, isUIEditable: false, defaultValue: 'uuid' }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  createdAt: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'createdAt', type: FieldMetadataType.DATE_TIME, label: i18nLabel(msg`Creation date`), description: i18nLabel(msg`Creation date`), icon: 'IconCalendar', isSystem: true, isNullable: false, isUIEditable: false, defaultValue: 'now', settings: { displayFormat: DateDisplayFormat.RELATIVE } }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  updatedAt: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'updatedAt', type: FieldMetadataType.DATE_TIME, label: i18nLabel(msg`Last update`), description: i18nLabel(msg`Last time the record was changed`), icon: 'IconCalendarClock', isSystem: true, isNullable: false, isUIEditable: false, defaultValue: 'now', settings: { displayFormat: DateDisplayFormat.RELATIVE } }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  deletedAt: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'deletedAt', type: FieldMetadataType.DATE_TIME, label: i18nLabel(msg`Deleted at`), description: i18nLabel(msg`Date when the record was deleted`), icon: 'IconCalendarMinus', isSystem: true, isNullable: true, isUIEditable: false, settings: { displayFormat: DateDisplayFormat.RELATIVE } }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  fileName: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'fileName', type: FieldMetadataType.TEXT, label: i18nLabel(msg`File name`), description: i18nLabel(msg`Original file name of the import`), icon: 'IconFile', isNullable: false }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  status: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      fieldName: 'status', type: FieldMetadataType.SELECT,
      label: i18nLabel(msg`Status`), description: i18nLabel(msg`Import batch status`),
      icon: 'IconProgress', isNullable: false, defaultValue: "'PENDING'",
      options: [
        { id: 'de78cb18-1538-44fe-8123-a33846861037', value: ImportBatchStatus.PENDING, label: i18nLabel(msg`Pending`), position: 0, color: 'sky' },
        { id: 'ede71553-7f72-4bd3-807c-afa1878d252d', value: ImportBatchStatus.PROCESSING, label: i18nLabel(msg`Processing`), position: 1, color: 'orange' },
        { id: '5b23b81b-869b-4fa1-bae2-4507cb6d5925', value: ImportBatchStatus.COMPLETED, label: i18nLabel(msg`Completed`), position: 2, color: 'green' },
        { id: '4eeb5ece-71b8-4619-a38e-41950a8f6932', value: ImportBatchStatus.FAILED, label: i18nLabel(msg`Failed`), position: 3, color: 'red' },
      ],
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  totalRows: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'totalRows', type: FieldMetadataType.NUMBER, label: i18nLabel(msg`Total rows`), description: i18nLabel(msg`Total number of rows in the file`), icon: 'IconTable', isNullable: false, defaultValue: 0 }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  importedRows: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'importedRows', type: FieldMetadataType.NUMBER, label: i18nLabel(msg`Imported rows`), description: i18nLabel(msg`Number of rows successfully imported`), icon: 'IconCircleCheck', isNullable: false, defaultValue: 0 }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  failedRows: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'failedRows', type: FieldMetadataType.NUMBER, label: i18nLabel(msg`Failed rows`), description: i18nLabel(msg`Number of rows that failed to import`), icon: 'IconCircleX', isNullable: false, defaultValue: 0 }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  errorLog: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'errorLog', type: FieldMetadataType.RAW_JSON, label: i18nLabel(msg`Error log`), description: i18nLabel(msg`Detailed errors per row`), icon: 'IconAlertCircle', isNullable: true }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  position: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'position', type: FieldMetadataType.POSITION, label: i18nLabel(msg`Position`), description: i18nLabel(msg`Record position`), icon: 'IconHierarchy2', isSystem: true, isNullable: true }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  createdBy: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'createdBy', type: FieldMetadataType.ACTOR, label: i18nLabel(msg`Created by`), description: i18nLabel(msg`The creator of the record`), icon: 'IconCreativeCommons', isSystem: false, isNullable: false, defaultValue: { source: "'MANUAL'", workspaceMemberId: 'null', name: "''", context: '{}' } }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  updatedBy: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'updatedBy', type: FieldMetadataType.ACTOR, label: i18nLabel(msg`Last updated by`), description: i18nLabel(msg`The last person who updated the record`), icon: 'IconCreativeCommons', isSystem: false, isNullable: false, defaultValue: { source: "'MANUAL'", workspaceMemberId: 'null', name: "''", context: '{}' } }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  persons: createStandardRelationFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      type: FieldMetadataType.RELATION, morphId: null,
      fieldName: 'persons', label: i18nLabel(msg`People`), description: i18nLabel(msg`People created by this import batch`),
      icon: 'IconUsers', isNullable: true,
      targetObjectName: 'person', targetFieldName: 'importBatch',
      settings: { relationType: RelationType.ONE_TO_MANY },
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
});
