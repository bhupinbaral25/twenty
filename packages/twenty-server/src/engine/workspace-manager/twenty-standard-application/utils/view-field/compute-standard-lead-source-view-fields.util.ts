import { type FlatViewField } from 'src/engine/metadata-modules/flat-view-field/types/flat-view-field.type';
import {
  createStandardViewFieldFlatMetadata,
  type CreateStandardViewFieldArgs,
} from 'src/engine/workspace-manager/twenty-standard-application/utils/view-field/create-standard-view-field-flat-metadata.util';

export const computeStandardLeadSourceViewFields = (
  args: Omit<CreateStandardViewFieldArgs<'leadSource'>, 'context'>,
): Record<string, FlatViewField> => {
  return {
    allLeadSourcesPlatform: createStandardViewFieldFlatMetadata({
      ...args,
      objectName: 'leadSource',
      context: { viewName: 'allLeadSources', viewFieldName: 'platform', fieldName: 'platform', position: 0, isVisible: true, size: 150 },
    }),
    allLeadSourcesName: createStandardViewFieldFlatMetadata({
      ...args,
      objectName: 'leadSource',
      context: { viewName: 'allLeadSources', viewFieldName: 'name', fieldName: 'name', position: 1, isVisible: true, size: 200 },
    }),
    allLeadSourcesIsActive: createStandardViewFieldFlatMetadata({
      ...args,
      objectName: 'leadSource',
      context: { viewName: 'allLeadSources', viewFieldName: 'isActive', fieldName: 'isActive', position: 2, isVisible: true, size: 100 },
    }),
  };
};
