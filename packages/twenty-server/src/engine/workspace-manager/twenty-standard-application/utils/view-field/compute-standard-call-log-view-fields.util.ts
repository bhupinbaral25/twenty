import { type FlatViewField } from 'src/engine/metadata-modules/flat-view-field/types/flat-view-field.type';
import {
  createStandardViewFieldFlatMetadata,
  type CreateStandardViewFieldArgs,
} from 'src/engine/workspace-manager/twenty-standard-application/utils/view-field/create-standard-view-field-flat-metadata.util';

export const computeStandardCallLogViewFields = (
  args: Omit<CreateStandardViewFieldArgs<'callLog'>, 'context'>,
): Record<string, FlatViewField> => {
  return {
    allCallLogsCalledAt: createStandardViewFieldFlatMetadata({
      ...args,
      objectName: 'callLog',
      context: { viewName: 'allCallLogs', viewFieldName: 'calledAt', fieldName: 'calledAt', position: 0, isVisible: true, size: 150 },
    }),
    allCallLogsStatus: createStandardViewFieldFlatMetadata({
      ...args,
      objectName: 'callLog',
      context: { viewName: 'allCallLogs', viewFieldName: 'status', fieldName: 'status', position: 1, isVisible: true, size: 120 },
    }),
    allCallLogsDirection: createStandardViewFieldFlatMetadata({
      ...args,
      objectName: 'callLog',
      context: { viewName: 'allCallLogs', viewFieldName: 'direction', fieldName: 'direction', position: 2, isVisible: true, size: 120 },
    }),
    allCallLogsDurationSeconds: createStandardViewFieldFlatMetadata({
      ...args,
      objectName: 'callLog',
      context: { viewName: 'allCallLogs', viewFieldName: 'durationSeconds', fieldName: 'durationSeconds', position: 3, isVisible: true, size: 120 },
    }),
  };
};
