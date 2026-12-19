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
import { getTsVectorColumnExpressionFromFields } from 'src/engine/workspace-manager/utils/get-ts-vector-column-expression.util';
import { SEARCH_FIELDS_BY_STANDARD_OBJECT_NAME } from 'src/engine/workspace-manager/twenty-standard-application/constants/search-fields-by-standard-object-name.constant';
import { i18nLabel } from 'src/engine/workspace-manager/twenty-standard-application/utils/i18n-label.util';
import { CallLogStatus } from 'src/modules/crm-leads/common/enums/call-log-status.enum';
import { CallLogDirection } from 'src/modules/crm-leads/common/enums/call-log-direction.enum';

export const buildCallLogStandardFlatFieldMetadatas = ({
  now,
  objectName,
  workspaceId,
  standardObjectMetadataRelatedEntityIds,
  dependencyFlatEntityMaps,
  twentyStandardApplicationId,
}: Omit<
  CreateStandardFieldArgs<'callLog', FieldMetadataType>,
  'context'
>): Record<AllStandardObjectFieldName<'callLog'>, FlatFieldMetadata> => ({
  id: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: { fieldName: 'id', type: FieldMetadataType.UUID, label: i18nLabel(msg`Id`), description: i18nLabel(msg`Id`), icon: 'Icon123', isSystem: true, isNullable: false, isUIEditable: false, defaultValue: 'uuid' },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  createdAt: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: { fieldName: 'createdAt', type: FieldMetadataType.DATE_TIME, label: i18nLabel(msg`Creation date`), description: i18nLabel(msg`Creation date`), icon: 'IconCalendar', isSystem: true, isNullable: false, isUIEditable: false, defaultValue: 'now', settings: { displayFormat: DateDisplayFormat.RELATIVE } },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  updatedAt: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: { fieldName: 'updatedAt', type: FieldMetadataType.DATE_TIME, label: i18nLabel(msg`Last update`), description: i18nLabel(msg`Last time the record was changed`), icon: 'IconCalendarClock', isSystem: true, isNullable: false, isUIEditable: false, defaultValue: 'now', settings: { displayFormat: DateDisplayFormat.RELATIVE } },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  deletedAt: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: { fieldName: 'deletedAt', type: FieldMetadataType.DATE_TIME, label: i18nLabel(msg`Deleted at`), description: i18nLabel(msg`Date when the record was deleted`), icon: 'IconCalendarMinus', isSystem: true, isNullable: true, isUIEditable: false, settings: { displayFormat: DateDisplayFormat.RELATIVE } },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  status: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      fieldName: 'status', type: FieldMetadataType.SELECT,
      label: i18nLabel(msg`Status`), description: i18nLabel(msg`Outcome of the call`),
      icon: 'IconProgress', isNullable: false, defaultValue: "'COMPLETED'",
      options: [
        { id: '601c7d48-8758-45dc-99aa-7126912cb773', value: CallLogStatus.COMPLETED, label: i18nLabel(msg`Completed`), position: 0, color: 'green' },
        { id: '99d1369f-990d-4729-b4a2-da8e290ce6dc', value: CallLogStatus.MISSED, label: i18nLabel(msg`Missed`), position: 1, color: 'red' },
        { id: '14a26a7e-9345-4bfb-91da-0ec800584580', value: CallLogStatus.VOICEMAIL, label: i18nLabel(msg`Voicemail`), position: 2, color: 'orange' },
        { id: '18b46bc0-01a5-4ea0-b6fc-07b6b63d28de', value: CallLogStatus.FAILED, label: i18nLabel(msg`Failed`), position: 3, color: 'gray' },
      ],
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  direction: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      fieldName: 'direction', type: FieldMetadataType.SELECT,
      label: i18nLabel(msg`Direction`), description: i18nLabel(msg`Whether the call was inbound or outbound`),
      icon: 'IconPhoneCall', isNullable: false, defaultValue: "'OUTBOUND'",
      options: [
        { id: '508dbd8d-55ee-4432-8efc-d07c24b5854f', value: CallLogDirection.INBOUND, label: i18nLabel(msg`Inbound`), position: 0, color: 'blue' },
        { id: '1b014b06-1dd9-4f26-ba4c-5b50934720bf', value: CallLogDirection.OUTBOUND, label: i18nLabel(msg`Outbound`), position: 1, color: 'purple' },
      ],
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  durationSeconds: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: { fieldName: 'durationSeconds', type: FieldMetadataType.NUMBER, label: i18nLabel(msg`Duration (s)`), description: i18nLabel(msg`Call duration in seconds`), icon: 'IconClock', isNullable: true },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  recordingUrl: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: { fieldName: 'recordingUrl', type: FieldMetadataType.TEXT, label: i18nLabel(msg`Recording URL`), description: i18nLabel(msg`URL to the call recording file`), icon: 'IconMicrophone', isNullable: true },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  transcriptUrl: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: { fieldName: 'transcriptUrl', type: FieldMetadataType.TEXT, label: i18nLabel(msg`Transcript URL`), description: i18nLabel(msg`URL to the transcript file`), icon: 'IconFileText', isNullable: true },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  transcriptText: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: { fieldName: 'transcriptText', type: FieldMetadataType.TEXT, label: i18nLabel(msg`Transcript`), description: i18nLabel(msg`Full text transcript of the call`), icon: 'IconAlignLeft', isNullable: true },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  notes: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: { fieldName: 'notes', type: FieldMetadataType.TEXT, label: i18nLabel(msg`Notes`), description: i18nLabel(msg`Staff notes from the call`), icon: 'IconNotes', isNullable: true },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  calledAt: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: { fieldName: 'calledAt', type: FieldMetadataType.DATE_TIME, label: i18nLabel(msg`Called at`), description: i18nLabel(msg`When the call was placed`), icon: 'IconCalendar', isNullable: true, settings: { displayFormat: DateDisplayFormat.RELATIVE } },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  position: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: { fieldName: 'position', type: FieldMetadataType.POSITION, label: i18nLabel(msg`Position`), description: i18nLabel(msg`Record position`), icon: 'IconHierarchy2', isSystem: true, isNullable: true },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  searchVector: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      fieldName: 'searchVector', type: FieldMetadataType.TS_VECTOR,
      label: i18nLabel(msg`Search vector`), description: i18nLabel(msg`Field used for full-text search`),
      icon: 'IconAbc', isSystem: true, isNullable: true,
      settings: { generatedType: 'STORED', asExpression: getTsVectorColumnExpressionFromFields(SEARCH_FIELDS_BY_STANDARD_OBJECT_NAME[objectName]) },
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  createdBy: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: { fieldName: 'createdBy', type: FieldMetadataType.ACTOR, label: i18nLabel(msg`Created by`), description: i18nLabel(msg`The creator of the record`), icon: 'IconCreativeCommons', isSystem: false, isNullable: false, defaultValue: { source: "'MANUAL'", workspaceMemberId: 'null', name: "''", context: '{}' } },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  updatedBy: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: { fieldName: 'updatedBy', type: FieldMetadataType.ACTOR, label: i18nLabel(msg`Last updated by`), description: i18nLabel(msg`The last person who updated the record`), icon: 'IconCreativeCommons', isSystem: false, isNullable: false, defaultValue: { source: "'MANUAL'", workspaceMemberId: 'null', name: "''", context: '{}' } },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  person: createStandardRelationFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      type: FieldMetadataType.RELATION, morphId: null,
      fieldName: 'person', label: i18nLabel(msg`Person`), description: i18nLabel(msg`Lead this call log belongs to`),
      icon: 'IconUser', isNullable: true, isUIEditable: false,
      targetObjectName: 'person', targetFieldName: 'callLogs',
      settings: { relationType: RelationType.MANY_TO_ONE, onDelete: RelationOnDeleteAction.SET_NULL, joinColumnName: 'personId' },
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  leadSource: createStandardRelationFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      type: FieldMetadataType.RELATION, morphId: null,
      fieldName: 'leadSource', label: i18nLabel(msg`Lead Source`), description: i18nLabel(msg`Channel this call came from`),
      icon: 'IconSourceCode', isNullable: true, isUIEditable: false,
      targetObjectName: 'leadSource', targetFieldName: 'callLogs',
      settings: { relationType: RelationType.MANY_TO_ONE, onDelete: RelationOnDeleteAction.SET_NULL, joinColumnName: 'leadSourceId' },
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  assignedTo: createStandardRelationFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      type: FieldMetadataType.RELATION, morphId: null,
      fieldName: 'assignedTo', label: i18nLabel(msg`Assigned To`), description: i18nLabel(msg`Staff member who made the call`),
      icon: 'IconUserCircle', isNullable: true, isUIEditable: false,
      targetObjectName: 'workspaceMember', targetFieldName: 'assignedCallLogs',
      settings: { relationType: RelationType.MANY_TO_ONE, onDelete: RelationOnDeleteAction.SET_NULL, joinColumnName: 'assignedToId' },
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
});
