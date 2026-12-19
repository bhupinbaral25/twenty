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
import { LeadSourcePlatform } from 'src/modules/crm-leads/common/enums/lead-source-platform.enum';

export const buildLeadSourceStandardFlatFieldMetadatas = ({
  now,
  objectName,
  workspaceId,
  standardObjectMetadataRelatedEntityIds,
  dependencyFlatEntityMaps,
  twentyStandardApplicationId,
}: Omit<
  CreateStandardFieldArgs<'leadSource', FieldMetadataType>,
  'context'
>): Record<AllStandardObjectFieldName<'leadSource'>, FlatFieldMetadata> => ({
  id: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      fieldName: 'id', type: FieldMetadataType.UUID,
      label: i18nLabel(msg`Id`), description: i18nLabel(msg`Id`),
      icon: 'Icon123', isSystem: true, isNullable: false, isUIEditable: false, defaultValue: 'uuid',
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  createdAt: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      fieldName: 'createdAt', type: FieldMetadataType.DATE_TIME,
      label: i18nLabel(msg`Creation date`), description: i18nLabel(msg`Creation date`),
      icon: 'IconCalendar', isSystem: true, isNullable: false, isUIEditable: false, defaultValue: 'now',
      settings: { displayFormat: DateDisplayFormat.RELATIVE },
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  updatedAt: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      fieldName: 'updatedAt', type: FieldMetadataType.DATE_TIME,
      label: i18nLabel(msg`Last update`), description: i18nLabel(msg`Last time the record was changed`),
      icon: 'IconCalendarClock', isSystem: true, isNullable: false, isUIEditable: false, defaultValue: 'now',
      settings: { displayFormat: DateDisplayFormat.RELATIVE },
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  deletedAt: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      fieldName: 'deletedAt', type: FieldMetadataType.DATE_TIME,
      label: i18nLabel(msg`Deleted at`), description: i18nLabel(msg`Date when the record was deleted`),
      icon: 'IconCalendarMinus', isSystem: true, isNullable: true, isUIEditable: false,
      settings: { displayFormat: DateDisplayFormat.RELATIVE },
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  platform: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      fieldName: 'platform', type: FieldMetadataType.SELECT,
      label: i18nLabel(msg`Platform`), description: i18nLabel(msg`Source platform for this lead channel`),
      icon: 'IconBrandMeta', isNullable: false, defaultValue: "'META'",
      options: [
        { id: '41441ccd-70b5-4e90-8b70-a59e96592d49', value: LeadSourcePlatform.META, label: i18nLabel(msg`Meta`), position: 0, color: 'blue' },
        { id: 'f03e9982-9e7d-4c9d-9927-dc782254bbf3', value: LeadSourcePlatform.TIKTOK, label: i18nLabel(msg`TikTok`), position: 1, color: 'pink' },
        { id: 'e9c582f1-e276-45eb-ac23-c619115abbc0', value: LeadSourcePlatform.MANUAL, label: i18nLabel(msg`Manual`), position: 2, color: 'green' },
        { id: '066ceade-5078-4a67-aa1b-0c170f0b0adb', value: LeadSourcePlatform.OTHER, label: i18nLabel(msg`Other`), position: 3, color: 'gray' },
      ],
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  name: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      fieldName: 'name', type: FieldMetadataType.TEXT,
      label: i18nLabel(msg`Name`), description: i18nLabel(msg`Display name for this lead source`),
      icon: 'IconAbc', isNullable: false,
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  isActive: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      fieldName: 'isActive', type: FieldMetadataType.BOOLEAN,
      label: i18nLabel(msg`Active`), description: i18nLabel(msg`Whether this lead source is currently active`),
      icon: 'IconCheck', isNullable: false, defaultValue: true,
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  credentials: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      fieldName: 'credentials', type: FieldMetadataType.RAW_JSON,
      label: i18nLabel(msg`Credentials`), description: i18nLabel(msg`API credentials for this platform`),
      icon: 'IconKey', isNullable: true,
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  position: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      fieldName: 'position', type: FieldMetadataType.POSITION,
      label: i18nLabel(msg`Position`), description: i18nLabel(msg`Record position`),
      icon: 'IconHierarchy2', isSystem: true, isNullable: true,
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  searchVector: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      fieldName: 'searchVector', type: FieldMetadataType.TS_VECTOR,
      label: i18nLabel(msg`Search vector`), description: i18nLabel(msg`Field used for full-text search`),
      icon: 'IconAbc', isSystem: true, isNullable: true,
      settings: {
        generatedType: 'STORED',
        asExpression: getTsVectorColumnExpressionFromFields(
          SEARCH_FIELDS_BY_STANDARD_OBJECT_NAME[objectName],
        ),
      },
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  createdBy: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      fieldName: 'createdBy', type: FieldMetadataType.ACTOR,
      label: i18nLabel(msg`Created by`), description: i18nLabel(msg`The creator of the record`),
      icon: 'IconCreativeCommons', isSystem: false, isNullable: false,
      defaultValue: { source: "'MANUAL'", workspaceMemberId: 'null', name: "''", context: '{}' },
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  updatedBy: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      fieldName: 'updatedBy', type: FieldMetadataType.ACTOR,
      label: i18nLabel(msg`Last updated by`), description: i18nLabel(msg`The last person who updated the record`),
      icon: 'IconCreativeCommons', isSystem: false, isNullable: false,
      defaultValue: { source: "'MANUAL'", workspaceMemberId: 'null', name: "''", context: '{}' },
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  callLogs: createStandardRelationFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      type: FieldMetadataType.RELATION, morphId: null,
      fieldName: 'callLogs', label: i18nLabel(msg`Call Logs`), description: i18nLabel(msg`Call logs for this lead source`),
      icon: 'IconPhone', isNullable: true,
      targetObjectName: 'callLog', targetFieldName: 'leadSource',
      settings: { relationType: RelationType.ONE_TO_MANY },
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  campaigns: createStandardRelationFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      type: FieldMetadataType.RELATION, morphId: null,
      fieldName: 'campaigns', label: i18nLabel(msg`Campaigns`), description: i18nLabel(msg`Campaigns linked to this lead source`),
      icon: 'IconSpeakerphone', isNullable: true,
      targetObjectName: 'campaign', targetFieldName: 'leadSource',
      settings: { relationType: RelationType.ONE_TO_MANY },
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  persons: createStandardRelationFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      type: FieldMetadataType.RELATION, morphId: null,
      fieldName: 'persons', label: i18nLabel(msg`People`), description: i18nLabel(msg`People who came from this lead source`),
      icon: 'IconUsers', isNullable: true,
      targetObjectName: 'person', targetFieldName: 'leadSource',
      settings: { relationType: RelationType.ONE_TO_MANY },
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
});
