import { useState, useMemo } from 'react';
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
    cellRenderer: (params: { value: string }) =>
      params.value ? formatCurrency(Number(params.value)) : '',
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
}: TableComponentProps<OrderRow> & {
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  onSortChange?: (field: string, direction: 'asc' | 'desc') => void;
}) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [_selectedOrder, setSelectedOrder] = useState<OrderRow | null>(null);

  const displaySortBy = sortBy
    ? (SORT_BY_TO_FIELD[sortBy] ?? sortBy)
    : undefined;
  const columnDefsWithSort = useMemo(() => {
    if (!displaySortBy || !sortOrder) return colDefs;
    return colDefs.map(col => ({
      ...col,
      sort: col.field === displaySortBy ? sortOrder : undefined,
      sortIndex: col.field === displaySortBy ? 0 : undefined,
    }));
  }, [displaySortBy, sortOrder]);

  const handleRowClick = (rowData: OrderRow) => {
    setSelectedOrder(rowData);
    setIsDrawerOpen(true);
    onRowClick?.(rowData);
  };

  if (error) {
    return (
      <div className="p-4 bg-white rounded-lg">
        <div className="text-center py-8 text-red-500">
          Error loading orders: {error.message}
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 bg-white rounded-lg">
      <Table
        rowData={data}
        columnDefs={columnDefsWithSort}
        loading={loading}
        onRowClicked={event => handleRowClick(event.data)}
        onSortChange={onSortChange}
      />

      {pagination && (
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
