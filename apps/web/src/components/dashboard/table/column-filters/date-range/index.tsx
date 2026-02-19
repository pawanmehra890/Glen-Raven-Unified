import { useGridFilter } from 'ag-grid-react';
import { useCallback, useState } from 'react';
import type { IRowNode, ColDef } from 'ag-grid-community';
import { Input } from '@/components/ui/input';

export interface DateRangeColumnFilterProps {
  model: { startDate: Date | null; endDate: Date | null } | null;
  onModelChange: (
    model: { startDate: Date | null; endDate: Date | null } | null
  ) => void;
  getValue: (node: IRowNode) => string | number;
  colDef: ColDef;
  field: string;
  title?: string;
}

const DateRangeColumnFilter: React.FC<DateRangeColumnFilterProps> = props => {
  const { field, title } = props;

  const [startDate, setStartDate] = useState<Date | undefined>(
    props.model?.startDate || undefined
  );
  const [endDate, setEndDate] = useState<Date | undefined>(
    props.model?.endDate || undefined
  );

  const handleStartDateChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const dateStr = e.target.value;
      const date = dateStr ? new Date(dateStr) : undefined;
      setStartDate(date);
      props.onModelChange({
        startDate: date || null,
        endDate: endDate || null,
      });
    },
    [endDate, props]
  );

  const handleEndDateChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const dateStr = e.target.value;
      const date = dateStr ? new Date(dateStr) : undefined;
      setEndDate(date);
      props.onModelChange({
        startDate: startDate || null,
        endDate: date || null,
      });
    },
    [startDate, props]
  );

  const handleClearFilter = useCallback(() => {
    setStartDate(undefined);
    setEndDate(undefined);
    props.onModelChange(null);
  }, [props]);

  const doesFilterPass = useCallback(
    ({ data }: { data: Record<string, unknown> }) => {
      // If no date range is set, show all rows
      if (!startDate && !endDate) {
        return true;
      }

      const cellValue = data[field];
      if (cellValue == null || cellValue === '') {
        return false;
      }

      // Convert cell value to Date object
      // Handle microsecond timestamp format (16 digits)
      let cellDate: Date;
      if (typeof cellValue === 'string' || typeof cellValue === 'number') {
        const numValue =
          typeof cellValue === 'string' ? Number(cellValue) : cellValue;
        // Check if it's a microsecond timestamp (16 digits)
        if (numValue > 9999999999999) {
          // Convert microseconds to milliseconds
          cellDate = new Date(numValue / 1000);
        } else {
          cellDate = new Date(numValue);
        }
      } else {
        return false;
      }

      // Check if date is within range
      if (startDate && endDate) {
        // Both start and end dates selected - show range
        const start = new Date(startDate);
        start.setHours(0, 0, 0, 0);
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        return cellDate >= start && cellDate <= end;
      } else if (startDate) {
        // Only start date selected - show from this date onwards
        const start = new Date(startDate);
        start.setHours(0, 0, 0, 0);
        return cellDate >= start;
      } else if (endDate) {
        // Only end date selected - show up to this date
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        return cellDate <= end;
      }

      return true;
    },
    [startDate, endDate, field]
  );

  useGridFilter({ doesFilterPass });

  const filterTitle = title || `Filter by ${field}`;
  const hasActiveFilter = startDate || endDate;

  // Format dates for input type="date" (YYYY-MM-DD)
  const formatDateForInput = (date?: Date) => {
    if (!date) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  return (
    <div className="p-4 w-64">
      <style>{`
        input[type="date"]::-webkit-calendar-picker-indicator {
          position: absolute;
          right: 8px;
          cursor: pointer;
        }
        input[type="date"] {
          position: relative;
        }
      `}</style>
      <div className="mb-3">
        <p className="text-sm font-semibold text-gray-700">{filterTitle}</p>
      </div>
      <div className="space-y-3">
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1.5">
            Start Date
          </label>
          <Input
            type="date"
            value={formatDateForInput(startDate)}
            onChange={handleStartDateChange}
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1.5">
            End Date
          </label>
          <Input
            type="date"
            value={formatDateForInput(endDate)}
            onChange={handleEndDateChange}
          />
        </div>
      </div>
      {hasActiveFilter && (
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

export default DateRangeColumnFilter;
