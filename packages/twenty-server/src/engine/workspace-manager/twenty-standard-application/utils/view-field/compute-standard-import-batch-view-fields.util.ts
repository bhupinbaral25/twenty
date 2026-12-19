import { type FlatViewField } from 'src/engine/metadata-modules/flat-view-field/types/flat-view-field.type';
import {
  createStandardViewFieldFlatMetadata,
  type CreateStandardViewFieldArgs,
} from 'src/engine/workspace-manager/twenty-standard-application/utils/view-field/create-standard-view-field-flat-metadata.util';

export const computeStandardImportBatchViewFields = (
  args: Omit<CreateStandardViewFieldArgs<'importBatch'>, 'context'>,
): Record<string, FlatViewField> => {
  return {
    allImportBatchesFileName: createStandardViewFieldFlatMetadata({
      ...args,
      objectName: 'importBatch',
      context: { viewName: 'allImportBatches', viewFieldName: 'fileName', fieldName: 'fileName', position: 0, isVisible: true, size: 200 },
    }),
    allImportBatchesStatus: createStandardViewFieldFlatMetadata({
      ...args,
      objectName: 'importBatch',
      context: { viewName: 'allImportBatches', viewFieldName: 'status', fieldName: 'status', position: 1, isVisible: true, size: 120 },
    }),
    allImportBatchesTotalRows: createStandardViewFieldFlatMetadata({
      ...args,
      objectName: 'importBatch',
      context: { viewName: 'allImportBatches', viewFieldName: 'totalRows', fieldName: 'totalRows', position: 2, isVisible: true, size: 100 },
    }),
    allImportBatchesImportedRows: createStandardViewFieldFlatMetadata({
      ...args,
      objectName: 'importBatch',
      context: { viewName: 'allImportBatches', viewFieldName: 'importedRows', fieldName: 'importedRows', position: 3, isVisible: true, size: 100 },
    }),
  };
};
