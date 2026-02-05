import { useState } from 'react';
import { type ColDef } from 'ag-grid-community';
import Table from '@/components/dashboard/table/Table';
import Pagination from '@/components/dashboard/table/pagination';
import type { TableComponentProps } from '@glen-raven/shared';
import OrderLinesRightSideDrawer from '@/components/dashboard/table/right-side-drawer/order-lines-right-sidedrawer';
import Badge, { type BadgeVariant } from '@/components/badge/badge';

type OrderLineRow = {
  'Product ID': string;
  Product: string;
  'Order ID': string;
  'Order Date': string;
  Quantity: string;
  'Line Total': string;
  'Fulfillment Method': string;
  'Ship Node': string;
  Status: string;
};
const colDefs: ColDef[] = [
  { field: 'Product ID' as const, filter: true, flex: 1 },
  { field: 'Product' as const, filter: true, flex: 1 },
  { field: 'Order ID' as const, filter: true, flex: 1 },
  { field: 'Order Date' as const, filter: true, flex: 1 },
  { field: 'Quantity' as const, filter: true, flex: 1 },
  { field: 'Line Total' as const, filter: true, flex: 1 },
  { field: 'Fulfillment Method' as const, filter: true, flex: 1 },
];
const getStatusVariant = (status: string): BadgeVariant => {
  switch (status) {
    case 'Included In Shipment':
      return 'included';
    case 'Pending':
      return 'warning';
    case 'Shipped':
      return 'sky';
    default:
      return 'default';
  }
};

const StatusCellRenderer = (props: { value: string }) => {
  return <Badge variant={getStatusVariant(props.value)} title={props.value} />;
};

const OrderLinesTable = ({
  data,
  loading = false,
  error,
  pagination,
  onRowClick,
}: TableComponentProps<OrderLineRow>) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedOrderLine, setSelectedOrderLine] =
    useState<OrderLineRow | null>(null);

  const handleRowClick = (rowData: OrderLineRow) => {
    setSelectedOrderLine(rowData);
    setIsDrawerOpen(true);
    onRowClick?.(rowData);
  };

  if (error) {
    return (
      <div className="p-4 bg-white rounded-lg">
        <div className="text-center py-8 text-red-500">
          Error loading order lines: {error.message}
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

      <OrderLinesRightSideDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </div>
  );
};

export default OrderLinesTable;
