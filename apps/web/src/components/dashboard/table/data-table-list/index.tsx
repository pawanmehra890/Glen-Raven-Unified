import { Button } from '@/components/ui/button';
import React from 'react';

export interface Column<T> {
  header: string;
  key: string;
  render?: (item: T, index: number) => React.ReactNode;
}

interface DataTableListProps<T extends { id: string }> {
  title?: string;
  data: T[];
  columns: Column<T>[];
  emptyMessage?: string;
  onRemove?: (id: string) => void;
  removeButtonText?: string;
  showRemoveButton?: boolean;
}

const DataTableList = <T extends { id: string }>({
  title,
  data,
  columns,
  emptyMessage = 'No items added yet.',
  onRemove,
  removeButtonText = 'Remove',
  showRemoveButton = true,
}: DataTableListProps<T>) => {
  const columnCount = showRemoveButton ? columns.length + 1 : columns.length;

  return (
    <div className="col-span-12 space-y-2">
      <div className="p-4 bg-gray-50 rounded-md flex flex-col gap-3">
        {title && (
          <div className="flex items-center justify-between">
            <div className="text-Neutral-Foreground-1-Rest text-sm font-semibold leading-5">
              {title} ({data.length})
            </div>
          </div>
        )}
        <div className="overflow-x-auto">
          <table className="w-full min-w-200">
            <thead>
              <tr className="border-b border-gray-300">
                {columns.map((column, index) => (
                  <th
                    key={`${column.key}-${index}`}
                    className="pb-2 text-center text-gray-500 text-xs font-bold"
                  >
                    {column.header}
                  </th>
                ))}
                {showRemoveButton && (
                  <th className="pb-2 text-center text-gray-500 text-xs font-bold">
                    Actions
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {data.length === 0 ? (
                <tr className="border-b border-gray-100">
                  <td
                    colSpan={columnCount}
                    className="py-4 text-center text-gray-500 text-sm"
                  >
                    {emptyMessage}
                  </td>
                </tr>
              ) : (
                data.map((item, index) => (
                  <tr key={item.id} className="border-b border-gray-100">
                    {columns.map((column, colIndex) => (
                      <td
                        key={`${item.id}-${column.key}-${colIndex}`}
                        className="py-2 px-2 text-center text-gray-600 text-sm font-normal"
                      >
                        {column.render
                          ? column.render(item, index)
                          : (item as any)[column.key]}
                      </td>
                    ))}
                    {showRemoveButton && onRemove && (
                      <td className="py-2 px-2 text-center">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => onRemove(item.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          {removeButtonText}
                        </Button>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DataTableList;
