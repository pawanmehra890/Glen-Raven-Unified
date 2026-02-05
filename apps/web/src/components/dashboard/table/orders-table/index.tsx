import { useState } from 'react';
import { type ColDef } from 'ag-grid-community';
import Table from '@/components/dashboard/table/Table';
import Badge, { type BadgeVariant } from '@/components/badge/badge';
import Pagination from '@/components/dashboard/table/pagination';
import type { TableComponentProps } from '@glen-raven/shared';
import OrdersRightSideDrawer from '@/components/dashboard/table/right-side-drawer/orders-right-side-drawer';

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
  { field: 'Order ID' as const, filter: true },
  { field: 'Customer ID' as const, filter: true },
  { field: 'Customer Name' as const, filter: true },
  { field: 'Postal Code' as const, filter: true },
  { field: 'Address' as const, filter: true },
  { field: 'Order Total' as const, filter: true },
  { field: 'Status' as const, cellRenderer: StatusCellRenderer, filter: true },
  { field: 'Order Date' as const, filter: true },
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
  const [selectedOrder, setSelectedOrder] = useState<OrderRow | null>(null);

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
    <div className="p-4 bg-white rounded-lg h-full flex flex-col">
      <div className="flex-1 overflow-auto">
        <Table
          rowData={rowData}
          columnDefs={colDefs}
          onRowClicked={event => handleRowClick(event.data)}
        />
      </div>

      <div className="mt-5 flex-shrink-0">
        <Pagination
          currentPage={1}
          totalPages={10}
          onPageChange={page => console.log('Page changed to:', page)}
        />
      </div>

      <OrdersRightSideDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </div>
  );
};

export default OrdersTable;
