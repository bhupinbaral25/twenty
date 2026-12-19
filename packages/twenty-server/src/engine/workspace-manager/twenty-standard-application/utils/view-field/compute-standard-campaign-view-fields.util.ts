import { type FlatViewField } from 'src/engine/metadata-modules/flat-view-field/types/flat-view-field.type';
import {
  createStandardViewFieldFlatMetadata,
  type CreateStandardViewFieldArgs,
} from 'src/engine/workspace-manager/twenty-standard-application/utils/view-field/create-standard-view-field-flat-metadata.util';

export const computeStandardCampaignViewFields = (
  args: Omit<CreateStandardViewFieldArgs<'campaign'>, 'context'>,
): Record<string, FlatViewField> => {
  return {
    allCampaignsName: createStandardViewFieldFlatMetadata({
      ...args,
      objectName: 'campaign',
      context: { viewName: 'allCampaigns', viewFieldName: 'name', fieldName: 'name', position: 0, isVisible: true, size: 200 },
    }),
    allCampaignsStatus: createStandardViewFieldFlatMetadata({
      ...args,
      objectName: 'campaign',
      context: { viewName: 'allCampaigns', viewFieldName: 'status', fieldName: 'status', position: 1, isVisible: true, size: 120 },
    }),
    allCampaignsObjective: createStandardViewFieldFlatMetadata({
      ...args,
      objectName: 'campaign',
      context: { viewName: 'allCampaigns', viewFieldName: 'objective', fieldName: 'objective', position: 2, isVisible: true, size: 150 },
    }),
    allCampaignsBudgetCents: createStandardViewFieldFlatMetadata({
      ...args,
      objectName: 'campaign',
      context: { viewName: 'allCampaigns', viewFieldName: 'budgetCents', fieldName: 'budgetCents', position: 3, isVisible: true, size: 120 },
    }),
  };
};
