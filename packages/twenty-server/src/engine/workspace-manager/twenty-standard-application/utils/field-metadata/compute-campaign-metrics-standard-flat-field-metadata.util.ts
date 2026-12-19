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

export const buildCampaignMetricsStandardFlatFieldMetadatas = ({
  now,
  objectName,
  workspaceId,
  standardObjectMetadataRelatedEntityIds,
  dependencyFlatEntityMaps,
  twentyStandardApplicationId,
}: Omit<
  CreateStandardFieldArgs<'campaignMetrics', FieldMetadataType>,
  'context'
>): Record<AllStandardObjectFieldName<'campaignMetrics'>, FlatFieldMetadata> => ({
  id: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'id', type: FieldMetadataType.UUID, label: i18nLabel(msg`Id`), description: i18nLabel(msg`Id`), icon: 'Icon123', isSystem: true, isNullable: false, isUIEditable: false, defaultValue: 'uuid' }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  createdAt: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'createdAt', type: FieldMetadataType.DATE_TIME, label: i18nLabel(msg`Creation date`), description: i18nLabel(msg`Creation date`), icon: 'IconCalendar', isSystem: true, isNullable: false, isUIEditable: false, defaultValue: 'now', settings: { displayFormat: DateDisplayFormat.RELATIVE } }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  updatedAt: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'updatedAt', type: FieldMetadataType.DATE_TIME, label: i18nLabel(msg`Last update`), description: i18nLabel(msg`Last time the record was changed`), icon: 'IconCalendarClock', isSystem: true, isNullable: false, isUIEditable: false, defaultValue: 'now', settings: { displayFormat: DateDisplayFormat.RELATIVE } }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  deletedAt: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'deletedAt', type: FieldMetadataType.DATE_TIME, label: i18nLabel(msg`Deleted at`), description: i18nLabel(msg`Date when the record was deleted`), icon: 'IconCalendarMinus', isSystem: true, isNullable: true, isUIEditable: false, settings: { displayFormat: DateDisplayFormat.RELATIVE } }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  date: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'date', type: FieldMetadataType.DATE_TIME, label: i18nLabel(msg`Date`), description: i18nLabel(msg`Date of the metrics snapshot`), icon: 'IconCalendar', isNullable: false, settings: { displayFormat: DateDisplayFormat.RELATIVE } }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  impressions: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'impressions', type: FieldMetadataType.NUMBER, label: i18nLabel(msg`Impressions`), description: i18nLabel(msg`Number of times the ad was shown`), icon: 'IconEye', isNullable: false, defaultValue: 0 }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  clicks: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'clicks', type: FieldMetadataType.NUMBER, label: i18nLabel(msg`Clicks`), description: i18nLabel(msg`Number of clicks on the ad`), icon: 'IconCursorClick', isNullable: false, defaultValue: 0 }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  leads: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'leads', type: FieldMetadataType.NUMBER, label: i18nLabel(msg`Leads`), description: i18nLabel(msg`Number of leads generated`), icon: 'IconUsers', isNullable: false, defaultValue: 0 }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  spendCents: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'spendCents', type: FieldMetadataType.NUMBER, label: i18nLabel(msg`Spend (cents)`), description: i18nLabel(msg`Amount spent in cents`), icon: 'IconCurrencyDollar', isNullable: false, defaultValue: 0 }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  costPerLeadCents: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'costPerLeadCents', type: FieldMetadataType.NUMBER, label: i18nLabel(msg`CPL (cents)`), description: i18nLabel(msg`Cost per lead in cents`), icon: 'IconMath', isNullable: true }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  position: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'position', type: FieldMetadataType.POSITION, label: i18nLabel(msg`Position`), description: i18nLabel(msg`Record position`), icon: 'IconHierarchy2', isSystem: true, isNullable: true }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  createdBy: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'createdBy', type: FieldMetadataType.ACTOR, label: i18nLabel(msg`Created by`), description: i18nLabel(msg`The creator of the record`), icon: 'IconCreativeCommons', isSystem: false, isNullable: false, defaultValue: { source: "'MANUAL'", workspaceMemberId: 'null', name: "''", context: '{}' } }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  updatedBy: createStandardFieldFlatMetadata({ objectName, workspaceId, context: { fieldName: 'updatedBy', type: FieldMetadataType.ACTOR, label: i18nLabel(msg`Last updated by`), description: i18nLabel(msg`The last person who updated the record`), icon: 'IconCreativeCommons', isSystem: false, isNullable: false, defaultValue: { source: "'MANUAL'", workspaceMemberId: 'null', name: "''", context: '{}' } }, standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now }),
  campaign: createStandardRelationFieldFlatMetadata({
    objectName, workspaceId,
    context: {
      type: FieldMetadataType.RELATION, morphId: null,
      fieldName: 'campaign', label: i18nLabel(msg`Campaign`), description: i18nLabel(msg`Campaign these metrics belong to`),
      icon: 'IconSpeakerphone', isNullable: true, isUIEditable: false,
      targetObjectName: 'campaign', targetFieldName: 'campaignMetrics',
      settings: { relationType: RelationType.MANY_TO_ONE, onDelete: RelationOnDeleteAction.CASCADE, joinColumnName: 'campaignId' },
    },
    standardObjectMetadataRelatedEntityIds, dependencyFlatEntityMaps, twentyStandardApplicationId, now,
  }),
});
