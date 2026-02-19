import { useState } from 'react';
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
  { field: 'Order ID' as const, filter: true, width: 150 },
  { field: 'Customer ID' as const, filter: true, width: 180 },
  { field: 'Customer Name' as const, filter: true, width: 250 },
  { field: 'Preferred DC' as const, filter: true, width: 180 },
  {
    field: 'Order Total' as const,
    cellRenderer: (params: { value: string }) =>
      formatCurrency(Number(params.value)),
    filter: true,
    width: 180,
    cellClass: 'text-right',
  },
  {
    field: 'Status' as const,
    cellRenderer: StatusCellRenderer,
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
    cellRenderer: (params: { value: string }) =>
      formatDate(params.value, { includeTime: true }),
    filter: true,
    width: 250,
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

const OrdersTable = ({
  data,
  loading = false,
  error,
  pagination,
  onRowClick,
}: TableComponentProps<OrderRow>) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [_selectedOrder, setSelectedOrder] = useState<OrderRow | null>(null);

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
        columnDefs={colDefs}
        loading={loading}
        onRowClicked={event => handleRowClick(event.data)}
      />

      {pagination && (
        <div className="mt-5">
          <Pagination
            currentPage={pagination.page}
            totalPages={pagination.totalPages}
            resultsPerPage={pagination.limit}
            onPageChange={pagination.onPageChange}
            onResultsPerPageChange={pagination.onLimitChange}
          />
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
