import { useState } from 'react';
import { type CellClickedEvent, type ColDef } from 'ag-grid-community';
import Table from '@/components/dashboard/table/Table';
import Pagination from '@/components/dashboard/table/pagination';
import type { TableComponentProps } from '@glen-raven/shared';
import CustomersRightSideDrawer from '@/components/dashboard/table/right-side-drawer/customers-right-siderawer';
import { useTabsStore, formatPhoneNumber } from '@glen-raven/shared';
import { getTabContent } from '@/utils/tabContentMap';

type CustomerRow = {
  'Customer ID': string;
  Organization: string;
  Phone: string;
  'Email ID': string;
  Address: string;
};
const colDefs: ColDef[] = [
  {
    field: 'Customer ID' as const,
    filter: true,
    cellClass: 'text-tertiary',
    flex: 1,
    minWidth: 140,
  },
  { field: 'Organization' as const, filter: true, flex: 1, minWidth: 140 },
  {
    field: 'Phone' as const,
    filter: true,
    flex: 1,
    minWidth: 120,
    cellRenderer: (params: { value: string }) =>
      params.value ? formatPhoneNumber(params.value) : '',
  },
  { field: 'Email ID' as const, filter: true, flex: 1, minWidth: 180 },
  { field: 'Address' as const, filter: true, flex: 1, minWidth: 140 },
];

const CustomersTable = ({
  data,
  loading = false,
  error,
  pagination,
  onRowClick,
  onCellClick,
}: TableComponentProps<CustomerRow>) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [_selectedCustomer, setSelectedCustomer] = useState<CustomerRow | null>(
    null
  );
  const { activeTabId, updateTabContent } = useTabsStore();

  const handleCellClick = (event: CellClickedEvent) => {
    const clickedColumn = event.colDef?.field;
    const rowData = event.data as CustomerRow;

    if (clickedColumn === 'Customer ID') {
      console.log('Customer ID clicked:', rowData['Customer ID']);

      // Replace the CURRENT tab instead of creating a new one.
      // Use the active tab id and show organization name as the tab title.
      const tabId = activeTabId || 'business';
      const tabTitle = rowData.Organization;
      const content = getTabContent('business-details');

      // updateTabContent keeps the same tab and just swaps content + title.
      if (content && tabId) {
        updateTabContent(tabId, content, tabTitle);
      }

      onCellClick?.(rowData, 'Customer ID');
    } else {
      setSelectedCustomer(rowData);
      setIsDrawerOpen(true);
      onRowClick?.(rowData);
    }
  };

  if (error) {
    return (
      <div className="p-4 bg-white rounded-lg">
        <div className="text-center py-8 text-red-500">
          Error loading customers: {error.message}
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
        onCellClicked={handleCellClick}
      />

      {pagination && (
        <div className="mt-5">
          <Pagination
            key={`customers-pagination-${pagination.page}-${pagination.limit}`}
            currentPage={pagination.page}
            totalPages={pagination.totalPages}
            resultsPerPage={pagination.limit}
            onPageChange={pagination.onPageChange}
            onResultsPerPageChange={pagination.onLimitChange}
          />
        </div>
      )}

      <CustomersRightSideDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </div>
  );
};

export default CustomersTable;
