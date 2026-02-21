import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Trash2Icon } from '@/assets/icons';
import { Edit2 } from 'lucide-react';

type Column<T> = {
  key: string;
  header: string;
  width?: string;
  headerClassName?: string;
  cellClassName?: string;
  render?: (item: T, rowIndex: number) => React.ReactNode;
};

type TableProps<T> = {
  title?: string;
  data: T[];
  columns: Column<T>[];
  emptyMessage?: string;
  className?: string;
  tableClassName?: string;
  hasActionsColumn?: boolean;
  onRemove?: (id: string | number) => void;
  removeButtonText?: string;
  showRemoveButton?: boolean;
  onEdit?: (item: T) => void;
  showEditButton?: boolean;
  actionsColumnWidth?: string;
};

export function CustomTable<T extends { id: string | number }>({
  title,
  data,
  columns,
  emptyMessage = 'No data found',
  className,
  tableClassName,
  showRemoveButton = false,
  onRemove,
  showEditButton = false,
  onEdit,
  actionsColumnWidth,
}: TableProps<T>) {
  // Build final columns list, optionally appending an "Actions" column
  const hasActions =
    (showRemoveButton && onRemove) || (showEditButton && onEdit);

  const columnsWithActions: Column<T>[] = hasActions
    ? [
        ...columns,
        {
          key: '__actions__',
          header: 'Actions',
          headerClassName: 'text-center',
          cellClassName: 'text-center',
          width: actionsColumnWidth || 'w-[140px] shrink-0',

          render: (item: T) => (
            <div className="flex items-center justify-center gap-1">
              {showEditButton && onEdit && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit(item)}
                  className="text-blue-600 hover:text-blue-700"
                >
                  <Edit2 className="w-4 h-4" />
                </Button>
              )}
              {showRemoveButton && onRemove && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => onRemove(item.id)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2Icon className="w-4 h-4 text-red-600" />
                </Button>
              )}
            </div>
          ),
        },
      ]
    : columns;

  return (
    <div className={cn('col-span-12 space-y-2', className)}>
      <div className="px-4 py-3 bg-gray-50 rounded-md flex flex-col gap-3">
        {title && (
          <div className="text-sm font-semibold text-gray-800">
            {title} ({data.length})
          </div>
        )}

        <div className="overflow-x-auto">
          <div className={cn('w-full', tableClassName)}>
            {/* ================= HEADER ================= */}
            <div className="flex w-full border-b border-gray-300 pb-2">
              {columnsWithActions.map((column, index) => (
                <div
                  key={column.key}
                  className={cn(
                    'text-xs font-bold text-gray-500',
                    column.width || 'flex-1',
                    column.headerClassName,
                    index === columnsWithActions.length - 1 && 'text-right' // Last column right-aligned
                  )}
                >
                  {column.header}
                </div>
              ))}
            </div>

            {/* ================= BODY ================= */}
            {data.length === 0 ? (
              <div className="py-4 text-center text-gray-400 text-sm">
                {emptyMessage}
              </div>
            ) : (
              data.map((item, rowIndex) => (
                <div
                  key={item.id}
                  className="flex w-full border-b border-gray-100 py-2"
                >
                  {columnsWithActions.map((column, index) => (
                    <div
                      key={column.key}
                      className={cn(
                        'text-xs text-gray-600',
                        column.width || 'flex-1',
                        column.cellClassName,
                        index === columnsWithActions.length - 1 && 'text-right' // Last column right-aligned
                      )}
                    >
                      {column.render
                        ? column.render(item, rowIndex)
                        : (item as any)[column.key]}
                    </div>
                  ))}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CustomTable;
