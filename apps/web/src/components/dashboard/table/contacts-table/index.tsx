import { type ColDef } from 'ag-grid-community';
import Table from '@/components/dashboard/table/Table';
import Badge, { type BadgeVariant } from '@/components/badge/badge';
import Pagination from '@/components/dashboard/table/pagination';

export type ContactRow = {
  'Contact Type': string;
  'Contact Name': string;
  'Email ID': string;
  'User ID': string;
  'Phone Number': string;
  Status: string;
};

export type ContactsTableProps = {
  rowData: ContactRow[];
  onCellClick?: (row: ContactRow) => void;
};

const StatusCellRenderer = (props: { value: string }) => {
  return (
    <Badge
      variant={getStatusVariant(props.value)}
      title={props.value}
      className="rounded-none"
    />
  );
};

const getStatusVariant = (status: string): BadgeVariant => {
  switch (status.toLowerCase()) {
    case 'active':
      return 'active';
    case 'inactive':
      return 'inactive';
    default:
      return 'default';
  }
};

const colDefs: ColDef[] = [
  { field: 'Contact Type' as const, filter: true },
  { field: 'Contact Name' as const, filter: true },
  { field: 'Email ID' as const, filter: true, width: 300 },
  { field: 'User ID' as const, filter: true, width: 300 },
  { field: 'Phone Number' as const, filter: true },
  { field: 'Status' as const, cellRenderer: StatusCellRenderer, filter: true },
];

const ContactsTable = ({ rowData, onCellClick }: ContactsTableProps) => {
  return (
    <div className="p-4 bg-white rounded-lg h-full flex flex-col">
      <div className="flex-1 overflow-auto">
        <Table
          rowData={rowData}
          columnDefs={colDefs}
          onCellClicked={event => {
            if (onCellClick) {
              onCellClick(event.data as ContactRow);
            }
          }}
        />
      </div>

      <div className=" flex-shrink-0">
        <Pagination
          currentPage={1}
          totalPages={10}
          onPageChange={page => console.log('Page changed to:', page)}
        />
      </div>
    </div>
  );
};

export default ContactsTable;
