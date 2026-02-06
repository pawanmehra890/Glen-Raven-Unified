import { type ColDef } from 'ag-grid-community';
import Table from '@/components/dashboard/table/Table';
import Badge, { type BadgeVariant } from '@/components/badge/badge';
import Pagination from '@/components/dashboard/table/pagination';

export type ContactDetailsOrderRow = {
  'Order ID': string;
  'Customer ID': string;
  'Customer Name': string;
  'Postal Code': string;
  Address: string;
  'Order Total': string;
  Status: string;
  'Order Date': string;
};

export type ContactDetailsTableProps = {
  rowData: ContactDetailsOrderRow[];
  onCellClick?: (row: ContactDetailsOrderRow) => void;
  pagination?: {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    resultsPerPage?: number;
    onResultsPerPageChange?: (limit: number) => void;
  };
};

const StatusCellRenderer = (props: { value: string }) => {
  return (
    <Badge
      variant={getStatusVariant(props.value)}
      title={props.value}
      className="rounded-full"
    />
  );
};

const getStatusVariant = (status: string): BadgeVariant => {
  switch (status) {
    case 'Pending':
      return 'warning';
    case 'In Transit':
      return 'sky';
    case 'Delivered':
      return 'success';
    case 'Cancelled':
      return 'cancelled';
    case 'Inactive':
      return 'inactive';
    default:
      return 'default';
  }
};

const colDefs: ColDef[] = [
  { field: 'Order ID' as const, filter: true, flex: 1 },
  { field: 'Customer ID' as const, filter: true, flex: 1 },
  { field: 'Customer Name' as const, filter: true, flex: 1 },
  { field: 'Postal Code' as const, filter: true, flex: 1 },
  { field: 'Address' as const, filter: true, flex: 1 },
  { field: 'Order Total' as const, filter: true, flex: 1 },
  {
    field: 'Status' as const,
    cellRenderer: StatusCellRenderer,
    filter: true,
    flex: 1,
  },
  { field: 'Order Date' as const, filter: true, flex: 1 },
];

const ContactDetailsTable = ({
  rowData,
  onCellClick,
  pagination,
}: ContactDetailsTableProps) => {
  return (
    <div className="p-4 bg-white rounded-lg h-full flex flex-col">
      <div className="flex-1 overflow-auto">
        <Table
          rowData={rowData}
          columnDefs={colDefs}
          onCellClicked={event => {
            if (onCellClick) {
              onCellClick(event.data as ContactDetailsOrderRow);
            }
          }}
        />
      </div>

      <div className="flex-shrink-0">
        {pagination ? (
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            resultsPerPage={pagination.resultsPerPage}
            onPageChange={pagination.onPageChange}
            onResultsPerPageChange={pagination.onResultsPerPageChange}
          />
        ) : (
          <Pagination
            currentPage={1}
            totalPages={10}
            onPageChange={page => console.log('Page changed to:', page)}
          />
        )}
      </div>
    </div>
  );
};

export default ContactDetailsTable;
