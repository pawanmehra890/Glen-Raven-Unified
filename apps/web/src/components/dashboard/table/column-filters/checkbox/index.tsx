import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useGridFilter } from 'ag-grid-react';
import { useCallback } from 'react';
import type { IRowNode, ColDef } from 'ag-grid-community';

export interface CheckboxColumnFilterProps {
  model: string[] | null;
  onModelChange: (model: string[] | null) => void;
  getValue: (node: IRowNode) => string;
  colDef: ColDef;
  options: string[];
  field: string;
  title?: string;
}

const CheckboxColumnFilter: React.FC<CheckboxColumnFilterProps> = props => {
  const { options, field, title } = props;

  // Default to all options selected when model is null
  const selectedValues = props.model || options;

  const handleValueToggle = useCallback(
    (value: string) => {
      let newValues: string[];

      if (selectedValues.includes(value)) {
        // Remove value from selection
        newValues = selectedValues.filter((v: string) => v !== value);
      } else {
        // Add value to selection
        newValues = [...selectedValues, value];
      }

      // Always set the model to the new array
      props.onModelChange(newValues);
    },
    [selectedValues, props]
  );

  const handleSelectAll = useCallback(() => {
    const allSelected = selectedValues.length === options.length;

    if (allSelected) {
      // Deselect all - set to empty array
      props.onModelChange([]);
    } else {
      // Select all - set to null (defaults to all)
      props.onModelChange(null);
    }
  }, [selectedValues, props, options.length]);

  const handleClearFilter = useCallback(() => {
    props.onModelChange(null);
  }, [props]);

  const doesFilterPass = useCallback(
    ({ data }: { data: Record<string, unknown> }) => {
      // If all values selected or no specific filter, show all rows
      if (
        !selectedValues ||
        selectedValues.length === 0 ||
        selectedValues.length === options.length
      ) {
        return true;
      }

      // Check if the row's value is in the selected values
      return selectedValues.includes(data[field] as string);
    },
    [selectedValues, field, options.length]
  );

  useGridFilter({ doesFilterPass });

  const filterTitle = title || `Filter by ${field}`;

  return (
    <div className="p-4 w-56">
      <div className="mb-3">
        <p className="text-sm font-semibold text-gray-700">{filterTitle}</p>
      </div>
      <div className="space-y-3">
        {/* Select All Checkbox */}
        <div className="flex items-center space-x-2 pb-2 border-b border-gray-200">
          <Checkbox
            id={`${field}-all`}
            checked={selectedValues.length === options.length}
            onCheckedChange={handleSelectAll}
          />
          <Label
            htmlFor={`${field}-all`}
            className="text-sm font-semibold cursor-pointer"
          >
            All
          </Label>
        </div>

        {/* Individual Checkboxes */}
        {options.map(option => (
          <div key={option} className="flex items-center space-x-2">
            <Checkbox
              id={`${field}-${option}`}
              checked={selectedValues.includes(option)}
              onCheckedChange={() => handleValueToggle(option)}
            />
            <Label
              htmlFor={`${field}-${option}`}
              className="text-sm font-normal cursor-pointer"
            >
              {option}
            </Label>
          </div>
        ))}
      </div>
      {selectedValues.length > 0 && selectedValues.length < options.length && (
        <button
          onClick={handleClearFilter}
          className="mt-4 text-sm text-blue-600 hover:text-blue-800 font-medium"
        >
          Clear Filter
        </button>
      )}
    </div>
  );
};

export default CheckboxColumnFilter;
