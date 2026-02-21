import { useState, useMemo } from 'react';
import { AlertCircle } from 'lucide-react';
import { type ColDef } from 'ag-grid-community';
import Table from '@/components/dashboard/table/Table';
import Badge, { type BadgeVariant } from '@/components/badge/badge';
import Pagination from '@/components/dashboard/table/pagination';
import {
  formatCurrency,
  formatDate,
  type TableComponentProps,
} from '@glen-raven/shared';
import OrdersRightSideDrawer from '@/components/dashboard/table/right-side-drawer/orders-right-side-drawer';
import CheckboxColumnFilter, {
  CheckboxColumnFilterProps,
} from '@/components/dashboard/table/column-filters/checkbox';
import DateRangeColumnFilter, {
  DateRangeColumnFilterProps,
} from '@/components/dashboard/table/column-filters/date-range';

type OrderRow = {
  'Order ID': string;
  'Customer ID': string;
  'Customer Name': string;
  'Preferred DC': string;
  'Order Total': string;
  Status: string;
  'Order Date': string;
};
const StatusCellRenderer = (props: { value: string }) => {
  return <Badge variant={getStatusVariant(props.value)} title={props.value} />;
};

const colDefs: ColDef[] = [
  { field: 'Order ID' as const, filter: true, flex: 1, minWidth: 120 },
  { field: 'Customer ID' as const, filter: true, flex: 1, minWidth: 120 },
  { field: 'Customer Name' as const, filter: true, flex: 1, minWidth: 140 },
  { field: 'Preferred DC' as const, filter: true, flex: 1, minWidth: 100 },
  {
    field: 'Order Total' as const,
    cellRenderer: (params: { value: string }) => {
      const num = Number(params.value);
      return params.value !== '' && !Number.isNaN(num)
        ? formatCurrency(num)
        : '';
    },
    filter: true,
    flex: 1,
    minWidth: 100,
    cellClass: 'text-right',
  },
  {
    field: 'Status' as const,
    cellRenderer: StatusCellRenderer,
    flex: 1,
    minWidth: 100,
    filter: (props: CheckboxColumnFilterProps) => (
      <CheckboxColumnFilter
        {...props}
        options={['Pending', 'In Transit', 'Delivered']}
        field="Status"
        title="Filter by Status"
      />
    ),
    width: 200,
  },
  {
    field: 'Order Date' as const,
    cellRenderer: (params: { value: string | number }) =>
      params.value != null && params.value !== ''
        ? formatDate(params.value, { includeTime: true })
        : '',
    filter: (props: DateRangeColumnFilterProps) => (
      <DateRangeColumnFilter
        {...props}
        field="Order Date"
        title="Filter by Order Date"
      />
    ),
    flex: 1,
    minWidth: 140,
    width: 200,
  },
];

/** Column keys and labels for the preferences modal (show/hide columns). */
export const ORDER_TABLE_PREFERENCE_ITEMS = colDefs.map(col => ({
  key: col.field as string,
  label: col.field as string,
}));

const getStatusVariant = (status: string): BadgeVariant => {
  switch (status) {
    case 'Pending':
      return 'warning';
    case 'In Transit':
      return 'sky';
    case 'Delivered':
      return 'success';
    default:
      return 'default';
  }
};

/** Map config sortBy (e.g. orderDate) to grid column field for sort indicator */
const SORT_BY_TO_FIELD: Record<string, string> = {
  orderDate: 'Order Date',
};

const OrdersTable = ({
  data,
  loading = false,
  error,
  pagination,
  onRowClick,
  sortBy,
  sortOrder = 'asc',
  onSortChange,
  columnVisibility,
  onRetry,
}: TableComponentProps<OrderRow> & {
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  onSortChange?: (field: string, direction: 'asc' | 'desc') => void;
  /** Column field -> visible. If not provided, all columns are visible. */
  columnVisibility?: Record<string, boolean>;
  /** Called when user clicks Try again in the error state. */
  onRetry?: () => void;
}) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [_selectedOrder, setSelectedOrder] = useState<OrderRow | null>(null);

  const displaySortBy = sortBy
    ? (SORT_BY_TO_FIELD[sortBy] ?? sortBy)
    : undefined;
  const columnDefsWithSort = useMemo(() => {
    let defs = colDefs;
    if (columnVisibility) {
      defs = defs.map(col => ({
        ...col,
        hide: !(columnVisibility[col.field as string] ?? true),
      }));
    }
    if (!displaySortBy || !sortOrder) return defs;
    return defs.map(col => ({
      ...col,
      sort: col.field === displaySortBy ? sortOrder : undefined,
      sortIndex: col.field === displaySortBy ? 0 : undefined,
    }));
  }, [displaySortBy, sortOrder, columnVisibility]);

  const handleRowClick = (rowData: OrderRow) => {
    setSelectedOrder(rowData);
    setIsDrawerOpen(true);
    onRowClick?.(rowData);
  };

  return (
    <div className="p-4 bg-white rounded-lg">
      <div
        className="relative"
        style={error ? { minHeight: '280px' } : undefined}
      >
        <Table
          rowData={error ? [] : data}
          columnDefs={columnDefsWithSort}
          loading={loading && !error}
          onRowClicked={event => handleRowClick(event.data)}
          onSortChange={onSortChange}
          suppressNoRowsOverlay={!!error}
        />
        {error && (
          <div
            className="absolute left-0 right-0 top-10 flex items-center justify-center bg-white py-12 px-4 text-center"
            style={{ minHeight: '240px' }}
          >
            <div className="flex flex-col items-center justify-center">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-red-50 text-red-600 mb-3">
                <AlertCircle className="w-6 h-6" aria-hidden />
              </div>
              <p className="text-sm font-medium text-gray-900 mb-4">
                Couldn't load orders
              </p>
              {onRetry && (
                <button
                  type="button"
                  onClick={onRetry}
                  className="text-sm font-medium text-tertiary hover:underline focus:outline-none focus:ring-2 focus:ring-tertiary/20 rounded cursor-pointer"
                >
                  Try again
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {pagination && !error && (
        <div className="mt-5">
          {'cursorMode' in pagination && pagination.cursorMode ? (
            <Pagination
              key={`orders-pagination-cursor-${pagination.limit}`}
              cursorMode
              hasNext={pagination.hasNext}
              hasPrev={pagination.hasPrev}
              onNext={pagination.onNext}
              onPrev={pagination.onPrev}
              resultsPerPage={pagination.limit}
              onResultsPerPageChange={pagination.onLimitChange}
              cursorTotalPages={
                'cursorTotalPages' in pagination
                  ? pagination.cursorTotalPages
                  : undefined
              }
              cursorCurrentPage={
                'cursorCurrentPage' in pagination
                  ? pagination.cursorCurrentPage
                  : undefined
              }
            />
          ) : (
            (() => {
              const p = pagination as {
                page: number;
                totalPages: number;
                limit: number;
                onPageChange: (page: number) => void;
                onLimitChange?: (limit: number) => void;
              };
              return (
                <Pagination
                  key={`orders-pagination-${p.page}-${p.limit}`}
                  currentPage={p.page}
                  totalPages={p.totalPages}
                  resultsPerPage={p.limit}
                  onPageChange={p.onPageChange}
                  onResultsPerPageChange={p.onLimitChange}
                />
              );
            })()
          )}
        </div>
      )}

      <OrdersRightSideDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </div>
  );
};

export default OrdersTable;
