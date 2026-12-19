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
import { CampaignStatus } from 'src/modules/crm-leads/common/enums/campaign-status.enum';

export const buildCampaignStandardFlatFieldMetadatas = ({
  now,
  objectName,
  workspaceId,
  standardObjectMetadataRelatedEntityIds,
  dependencyFlatEntityMaps,
  twentyStandardApplicationId,
}: Omit<
  CreateStandardFieldArgs<'campaign', FieldMetadataType>,
  'context'
>): Record<AllStandardObjectFieldName<'campaign'>, FlatFieldMetadata> => ({
  id: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'id', type: FieldMetadataType.UUID, label: i18nLabel(msg`Id`), description: i18nLabel(msg`Id`), icon: 'Icon123', isSystem: true, isNullable: false, isUIEditable: false, defaultValue: 'uuid' }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  createdAt: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'createdAt', type: FieldMetadataType.DATE_TIME, label: i18nLabel(msg`Creation date`), description: i18nLabel(msg`Creation date`), icon: 'IconCalendar', isSystem: true, isNullable: false, isUIEditable: false, defaultValue: 'now', settings: { displayFormat: DateDisplayFormat.RELATIVE } }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  updatedAt: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'updatedAt', type: FieldMetadataType.DATE_TIME, label: i18nLabel(msg`Last update`), description: i18nLabel(msg`Last time the record was changed`), icon: 'IconCalendarClock', isSystem: true, isNullable: false, isUIEditable: false, defaultValue: 'now', settings: { displayFormat: DateDisplayFormat.RELATIVE } }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  deletedAt: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'deletedAt', type: FieldMetadataType.DATE_TIME, label: i18nLabel(msg`Deleted at`), description: i18nLabel(msg`Date when the record was deleted`), icon: 'IconCalendarMinus', isSystem: true, isNullable: true, isUIEditable: false, settings: { displayFormat: DateDisplayFormat.RELATIVE } }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  name: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'name', type: FieldMetadataType.TEXT, label: i18nLabel(msg`Name`), description: i18nLabel(msg`Campaign display name`), icon: 'IconAbc', isNullable: false }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  metaCampaignId: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'metaCampaignId', type: FieldMetadataType.TEXT, label: i18nLabel(msg`Meta Campaign ID`), description: i18nLabel(msg`Facebook Ads campaign ID`), icon: 'IconBrandMeta', isNullable: true }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  status: createStandardFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      fieldName: 'status', type: FieldMetadataType.SELECT,
      label: i18nLabel(msg`Status`), description: i18nLabel(msg`Campaign status`),
      icon: 'IconProgress', isNullable: false, defaultValue: "'ACTIVE'",
      options: [
        { id: '1cb0b56c-d595-4330-9d2b-a83461c6457e', value: CampaignStatus.ACTIVE, label: i18nLabel(msg`Active`), position: 0, color: 'green' },
        { id: 'b74d0a5a-5fed-4879-aabd-7d3128ca7f7e', value: CampaignStatus.PAUSED, label: i18nLabel(msg`Paused`), position: 1, color: 'orange' },
        { id: 'af81c3bc-93c6-4e87-b7bf-95f88ed145fe', value: CampaignStatus.COMPLETED, label: i18nLabel(msg`Completed`), position: 2, color: 'blue' },
        { id: '2ebd5dbc-b793-4384-b8b1-a6cd9c8e8645', value: CampaignStatus.ARCHIVED, label: i18nLabel(msg`Archived`), position: 3, color: 'gray' },
      ],
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  objective: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'objective', type: FieldMetadataType.TEXT, label: i18nLabel(msg`Objective`), description: i18nLabel(msg`Meta campaign objective (e.g. LEAD_GENERATION)`), icon: 'IconTarget', isNullable: true }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  budgetCents: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'budgetCents', type: FieldMetadataType.NUMBER, label: i18nLabel(msg`Budget (cents)`), description: i18nLabel(msg`Total campaign budget in cents`), icon: 'IconCurrencyDollar', isNullable: true }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  startDate: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'startDate', type: FieldMetadataType.DATE_TIME, label: i18nLabel(msg`Start date`), description: i18nLabel(msg`When the campaign starts`), icon: 'IconCalendarPlus', isNullable: true, settings: { displayFormat: DateDisplayFormat.RELATIVE } }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  endDate: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'endDate', type: FieldMetadataType.DATE_TIME, label: i18nLabel(msg`End date`), description: i18nLabel(msg`When the campaign ends`), icon: 'IconCalendarMinus', isNullable: true, settings: { displayFormat: DateDisplayFormat.RELATIVE } }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  position: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'position', type: FieldMetadataType.POSITION, label: i18nLabel(msg`Position`), description: i18nLabel(msg`Record position`), icon: 'IconHierarchy2', isSystem: true, isNullable: true }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  searchVector: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'searchVector', type: FieldMetadataType.TS_VECTOR, label: i18nLabel(msg`Search vector`), description: i18nLabel(msg`Field used for full-text search`), icon: 'IconAbc', isSystem: true, isNullable: true, settings: { generatedType: 'STORED', asExpression: getTsVectorColumnExpressionFromFields(SEARCH_FIELDS_BY_STANDARD_OBJECT_NAME[objectName]) } }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  createdBy: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'createdBy', type: FieldMetadataType.ACTOR, label: i18nLabel(msg`Created by`), description: i18nLabel(msg`The creator of the record`), icon: 'IconCreativeCommons', isSystem: false, isNullable: false, defaultValue: { source: "'MANUAL'", workspaceMemberId: 'null', name: "''", context: '{}' } }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  updatedBy: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'updatedBy', type: FieldMetadataType.ACTOR, label: i18nLabel(msg`Last updated by`), description: i18nLabel(msg`The last person who updated the record`), icon: 'IconCreativeCommons', isSystem: false, isNullable: false, defaultValue: { source: "'MANUAL'", workspaceMemberId: 'null', name: "''", context: '{}' } }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  leadSource: createStandardRelationFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      type: FieldMetadataType.RELATION, morphId: null,
      fieldName: 'leadSource', label: i18nLabel(msg`Lead Source`), description: i18nLabel(msg`The lead source this campaign belongs to`),
      icon: 'IconSourceCode', isNullable: true, isUIEditable: false,
      targetObjectName: 'leadSource', targetFieldName: 'campaigns',
      settings: { relationType: RelationType.MANY_TO_ONE, onDelete: RelationOnDeleteAction.SET_NULL, joinColumnName: 'leadSourceId' },
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
  campaignMetrics: createStandardRelationFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      type: FieldMetadataType.RELATION, morphId: null,
      fieldName: 'campaignMetrics', label: i18nLabel(msg`Metrics`), description: i18nLabel(msg`Daily performance metrics`),
      icon: 'IconChartBar', isNullable: true,
      targetObjectName: 'campaignMetrics', targetFieldName: 'campaign',
      settings: { relationType: RelationType.ONE_TO_MANY },
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
});
