import { msg } from '@lingui/core/macro';
import {
  DateDisplayFormat,
  FieldMetadataType,
  RelationOnDeleteAction,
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
import { LeadStage } from 'src/modules/crm-leads/common/enums/lead-stage.enum';

export const buildLeadStageHistoryStandardFlatFieldMetadatas = ({
  now,
  objectName,
  workspaceId,
  standardObjectMetadataRelatedEntityIds,
  dependencyFlatEntityMaps,
  twentyStandardApplicationId,
}: Omit<
  CreateStandardFieldArgs<'leadStageHistory', FieldMetadataType>,
  'context'
>): Record<AllStandardObjectFieldName<'leadStageHistory'>, FlatFieldMetadata> => ({
  id: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'id', type: FieldMetadataType.UUID, label: i18nLabel(msg`Id`), description: i18nLabel(msg`Id`), icon: 'Icon123', isSystem: true, isNullable: false, isUIEditable: false, defaultValue: 'uuid' }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  createdAt: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'createdAt', type: FieldMetadataType.DATE_TIME, label: i18nLabel(msg`Creation date`), description: i18nLabel(msg`Creation date`), icon: 'IconCalendar', isSystem: true, isNullable: false, isUIEditable: false, defaultValue: 'now', settings: { displayFormat: DateDisplayFormat.RELATIVE } }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  updatedAt: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'updatedAt', type: FieldMetadataType.DATE_TIME, label: i18nLabel(msg`Last update`), description: i18nLabel(msg`Last time the record was changed`), icon: 'IconCalendarClock', isSystem: true, isNullable: false, isUIEditable: false, defaultValue: 'now', settings: { displayFormat: DateDisplayFormat.RELATIVE } }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  deletedAt: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'deletedAt', type: FieldMetadataType.DATE_TIME, label: i18nLabel(msg`Deleted at`), description: i18nLabel(msg`Date when the record was deleted`), icon: 'IconCalendarMinus', isSystem: true, isNullable: true, isUIEditable: false, settings: { displayFormat: DateDisplayFormat.RELATIVE } }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  stageFrom: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      fieldName: 'stageFrom', type: FieldMetadataType.SELECT,
      label: i18nLabel(msg`Stage From`), description: i18nLabel(msg`Previous lead stage`),
      icon: 'IconArrowLeft', isNullable: true,
      options: [
        { id: 'c263f5f0-d14f-46fa-a046-da791f19657b', value: LeadStage.NEW, label: i18nLabel(msg`New`), position: 0, color: 'blue' },
        { id: '0a02233c-97bb-4693-a8be-024338d0f9cb', value: LeadStage.CONTACTED, label: i18nLabel(msg`Contacted`), position: 1, color: 'sky' },
        { id: '501fea25-14e3-44fa-b05b-b7de2912750c', value: LeadStage.QUALIFIED, label: i18nLabel(msg`Qualified`), position: 2, color: 'green' },
        { id: '6217443a-20a4-4108-a1e6-eb090d3979bc', value: LeadStage.CONVERTED, label: i18nLabel(msg`Converted`), position: 3, color: 'purple' },
        { id: '1b62c17a-a0b7-47fa-8289-9cc00f6a034d', value: LeadStage.LOST, label: i18nLabel(msg`Lost`), position: 4, color: 'red' },
      ],
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  stageTo: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      fieldName: 'stageTo', type: FieldMetadataType.SELECT,
      label: i18nLabel(msg`Stage To`), description: i18nLabel(msg`New lead stage`),
      icon: 'IconArrowRight', isNullable: false, defaultValue: "'NEW'",
      options: [
        { id: 'c263f5f0-d14f-46fa-a046-da791f19657b', value: LeadStage.NEW, label: i18nLabel(msg`New`), position: 0, color: 'blue' },
        { id: '0a02233c-97bb-4693-a8be-024338d0f9cb', value: LeadStage.CONTACTED, label: i18nLabel(msg`Contacted`), position: 1, color: 'sky' },
        { id: '501fea25-14e3-44fa-b05b-b7de2912750c', value: LeadStage.QUALIFIED, label: i18nLabel(msg`Qualified`), position: 2, color: 'green' },
        { id: '6217443a-20a4-4108-a1e6-eb090d3979bc', value: LeadStage.CONVERTED, label: i18nLabel(msg`Converted`), position: 3, color: 'purple' },
        { id: '1b62c17a-a0b7-47fa-8289-9cc00f6a034d', value: LeadStage.LOST, label: i18nLabel(msg`Lost`), position: 4, color: 'red' },
      ],
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  reason: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'reason', type: FieldMetadataType.TEXT, label: i18nLabel(msg`Reason`), description: i18nLabel(msg`Why the stage changed`), icon: 'IconNotes', isNullable: true }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  position: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'position', type: FieldMetadataType.POSITION, label: i18nLabel(msg`Position`), description: i18nLabel(msg`Record position`), icon: 'IconHierarchy2', isSystem: true, isNullable: true }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  createdBy: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'createdBy', type: FieldMetadataType.ACTOR, label: i18nLabel(msg`Created by`), description: i18nLabel(msg`The creator of the record`), icon: 'IconCreativeCommons', isSystem: false, isNullable: false, defaultValue: { source: "'MANUAL'", workspaceMemberId: 'null', name: "''", context: '{}' } }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  updatedBy: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'updatedBy', type: FieldMetadataType.ACTOR, label: i18nLabel(msg`Last updated by`), description: i18nLabel(msg`The last person who updated the record`), icon: 'IconCreativeCommons', isSystem: false, isNullable: false, defaultValue: { source: "'MANUAL'", workspaceMemberId: 'null', name: "''", context: '{}' } }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  person: createStandardRelationFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      type: FieldMetadataType.RELATION, morphId: null,
      fieldName: 'person', label: i18nLabel(msg`Person`), description: i18nLabel(msg`Lead whose stage changed`),
      icon: 'IconUser', isNullable: true, isUIEditable: false,
      targetObjectName: 'person', targetFieldName: 'leadStageHistories',
      settings: { relationType: RelationType.MANY_TO_ONE, onDelete: RelationOnDeleteAction.CASCADE, joinColumnName: 'personId' },
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  changedBy: createStandardRelationFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      type: FieldMetadataType.RELATION, morphId: null,
      fieldName: 'changedBy', label: i18nLabel(msg`Changed by`), description: i18nLabel(msg`Staff member who changed the stage`),
      icon: 'IconUserCircle', isNullable: true, isUIEditable: false,
      targetObjectName: 'workspaceMember', targetFieldName: 'leadStageChanges',
      settings: { relationType: RelationType.MANY_TO_ONE, onDelete: RelationOnDeleteAction.SET_NULL, joinColumnName: 'changedById' },
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
});
