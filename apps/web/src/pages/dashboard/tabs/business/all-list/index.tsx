import { useState, useMemo, useEffect } from 'react';
import SearchBar from '@/components/dashboard/table/search-bar';
import FiltersModal from '@/components/dashboard/modals/filter-modal';
import ExportModal from '@/components/dashboard/modals/export-modal';
import SaveFiltersModal from '@/components/dashboard/modals/save-filters-modal';
import PreferencesModal from '@/components/dashboard/modals/preferences-modal';
import ConfirmationModal from '@/components/dashboard/modals/confirmation';
import {
  useSavedSearches,
  useTableFilters,
  useCustomerSearch,
  useFilterFields,
  useTabsStore,
  CUSTOMER_TABLE_FIELDS,
} from '@glen-raven/shared';
import SavedSearches from '@/components/dashboard/table/saved-searches';
import CustomersTable from '@/components/dashboard/table/customers-table';

type CustomerRow = {
  'Customer ID': string;
  Organization: string;
  Phone: string;
  'Email ID': string;
  Address: string;
};

const preferenceItems = [
  { key: 'orderId', label: 'Order ID' },
  { key: 'customerId', label: 'Customer ID' },
  { key: 'customerName', label: 'Customer Name' },
  { key: 'postalCode', label: 'Postal Code' },
  { key: 'address', label: 'Address' },
  { key: 'orderTotal', label: 'Order Total' },
  { key: 'status', label: 'Status' },
  { key: 'orderDate', label: 'Order Date' },
];

const exportColumns = [
  { key: 'orderId', label: 'Order ID' },
  { key: 'customerName', label: 'Customer Name' },
  { key: 'servingDc', label: 'Serving DC' },
  { key: 'orderValue', label: 'Order Value' },
  { key: 'status', label: 'Status' },
];

/** Map Customer OpenSearch _source (personInfo or flat customerId shape) to table CustomerRow. */
function mapCustomerToRow(
  raw: import('@glen-raven/shared').CustomerSearchHitSource
): CustomerRow {
  if (!raw) {
    return {
      'Customer ID': '',
      Organization: '',
      Phone: '',
      'Email ID': '',
      Address: '',
    };
  }
  // Legacy shape: _source.personInfo
  if ('personInfo' in raw && raw.personInfo) {
    const p = raw.personInfo;
    return {
      'Customer ID': p.personInfoKey ?? '',
      Organization: p.company ?? '',
      Phone: p.dayPhone ?? p.mobilePhone ?? '',
      'Email ID': p.email ?? '',
      Address: p.addressLine1 ?? '',
    };
  }
  // Flat shape: _source.customerId, organizationCode (no phone/email/address in response)
  const flat = raw as import('@glen-raven/shared').CustomerSearchHitSourceFlat;
  return {
    'Customer ID': flat.customerId ?? flat.customerKey ?? '',
    Organization: flat.organizationCode ?? '',
    Phone: '',
    'Email ID': '',
    Address: '',
  };
}

const AllBusiness = () => {
  const tableType = 'customers';
  const getTabData = useTabsStore(s => s.getTabData);
  const updateTabData = useTabsStore(s => s.updateTabData);

  // Fetch filter fields from API
  const { data: filterFields = [], isLoading: isLoadingFilters } =
    useFilterFields(tableType);

  // Use table filters hook (filters not sent to OpenSearch)
  const tableFilters = useTableFilters(tableType);

  // Apply initialSearch from tab data when opened from dashboard search (once on mount)
  useEffect(() => {
    const tabData = getTabData('business');
    const initialSearch = tabData?.initialSearch as string | undefined;
    if (initialSearch != null && initialSearch !== '') {
      tableFilters.setFiltersAndSearch({}, initialSearch);
      updateTabData('business', { initialSearch: undefined });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once on mount only
  }, []);

  // OpenSearch: list driven by search bar (empty or with text), no filters to API
  const offset = (tableFilters.page - 1) * tableFilters.limit;
  const {
    items: customerSearchItems = [],
    total: customerTotal = 0,
    isLoading: isLoadingData,
    isFetching: isFetchingData,
    error: dataError,
    refetch: refetchTableData,
  } = useCustomerSearch({
    text: tableFilters.debouncedSearch,
    offset,
    limit: tableFilters.limit,
    allowEmpty: true,
    debounceMs: 400,
    fields: CUSTOMER_TABLE_FIELDS,
  });

  const tableData = useMemo(() => {
    const items = (customerSearchItems ?? [])
      .filter((raw): raw is NonNullable<typeof raw> => raw != null)
      .map(mapCustomerToRow);
    const totalPages = Math.ceil(customerTotal / tableFilters.limit) || 1;
    return {
      items,
      total: customerTotal,
      page: tableFilters.page,
      limit: tableFilters.limit,
      totalPages,
      hasNext: tableFilters.page < totalPages,
      hasPrev: tableFilters.page > 1,
    };
  }, [
    customerSearchItems,
    customerTotal,
    tableFilters.page,
    tableFilters.limit,
  ]);

  // Active search state
  const [activeSearchId, setActiveSearchId] = useState<string | null>(null);

  // Saved searches hook
  const {
    savedSearches,
    saveSearch,
    updateSearch,
    deleteSearch,
    loadSearch,
    isDuplicateName,
  } = useSavedSearches({
    tableType,
    filterFields,
  });

  // Modal states
  const [filterOpen, setFilterOpen] = useState(false);
  const [saveFiltersOpen, setSaveFiltersOpen] = useState(false);
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const [editingSearchId, setEditingSearchId] = useState<string | null>(null);
  const [preferences, setPreferences] = useState<Record<string, boolean>>({
    customerId: true,
    organization: false,
    phone: false,
    email: false,
    address: false,
  });

  function handlePreferencesApply(prefs: Record<string, boolean>) {
    setPreferences(prefs);
    setPreferencesOpen(false);
    console.log('Preferences applied:', prefs);
    // TODO: Save preferences to localStorage or API
  }

  const [exportOpen, setExportOpen] = useState(false);
  const [deleteSearchConfirmId, setDeleteSearchConfirmId] = useState<
    string | null
  >(null);

  function handleFilterApply(values: Record<string, string | string[]>) {
    tableFilters.setFilters(values);
    // Don't clear activeSearchId - let hasActiveSearchChanged handle the update button
    setFilterOpen(false);
  }

  function handleClearSearch() {
    // Clear filters and search
    tableFilters.clearFilters();
    setActiveSearchId(null);
    // Trigger refetch with cleared filters/search - React Query will automatically refetch when queryParams change
    // The loading state (isFetching) will be shown automatically
    refetchTableData();
  }

  function handleRefresh() {
    refetchTableData();
  }

  function handleSaveSearch() {
    setEditingSearchId(null);
    setSaveFiltersOpen(true);
  }

  async function handleSaveFilterName(filterName: string) {
    try {
      if (editingSearchId) {
        await updateSearch(editingSearchId, {
          name: filterName,
          filters: tableFilters.filters,
          search: tableFilters.searchValue || undefined,
        });
        setSaveFiltersOpen(false);
        setEditingSearchId(null);
        setActiveSearchId(editingSearchId);
      } else {
        const newSearch = await saveSearch(
          filterName,
          tableFilters.filters,
          tableFilters.searchValue || undefined
        );
        setSaveFiltersOpen(false);
        setActiveSearchId(newSearch.id);
      }
    } catch (error) {
      console.error('Failed to save search:', error);
    }
  }

  function handleLoadSearch(searchId: string) {
    // Check if this is a different search than the current one
    if (activeSearchId === searchId) {
      return; // Already active, no need to reload
    }

    const loadedData = loadSearch(searchId);
    if (loadedData) {
      setActiveSearchId(searchId); // Update tab highlight immediately
      tableFilters.setFiltersAndSearch(loadedData.filters, loadedData.search); // Syncs filters + search + debouncedSearch so queryParams update in one render
      // useTableData will refetch automatically when queryParams change (no need to call refetchTableData here)
    }
  }

  async function handleDeleteSearch(searchId: string) {
    try {
      const wasActive = activeSearchId === searchId;

      // Delete the search (this will automatically remove it from the savedSearches list via React Query)
      await deleteSearch(searchId);

      // If the deleted search was active, reset to default state (All Orders)
      if (wasActive) {
        setActiveSearchId(null);
        tableFilters.clearFilters();
        // Trigger refetch with cleared filters/search - React Query will automatically refetch when queryParams change
        // The loading state (isFetching) will be shown automatically
        refetchTableData();
      }
    } catch (error) {
      console.error('Failed to delete search:', error);
      // TODO: Show error message to user
    }
  }

  function handleConfirmDeleteSearch() {
    if (deleteSearchConfirmId) {
      handleDeleteSearch(deleteSearchConfirmId);
      setDeleteSearchConfirmId(null);
    }
  }

  function handleEditSearch(searchId: string) {
    const search = savedSearches.find(s => s.id === searchId);
    if (search) {
      tableFilters.setFiltersAndSearch(search.filters, search.search);
      setEditingSearchId(searchId);
      setActiveSearchId(searchId);
      setSaveFiltersOpen(true);
    }
  }

  // Check if active saved search has been modified
  const hasActiveSearchChanged = useMemo(() => {
    if (!activeSearchId) return false;

    const activeSearch = savedSearches.find(s => s.id === activeSearchId);
    if (!activeSearch) return false;

    // Compare filters
    const currentFilters = tableFilters.filters;
    const savedFilters = activeSearch.filters;

    // Check if filters are different
    const filtersChanged =
      JSON.stringify(currentFilters) !== JSON.stringify(savedFilters);

    // Check if search value is different
    const currentSearch = tableFilters.searchValue || '';
    const savedSearch = activeSearch.search || '';
    const searchChanged = currentSearch !== savedSearch;

    return filtersChanged || searchChanged;
  }, [
    activeSearchId,
    savedSearches,
    tableFilters.filters,
    tableFilters.searchValue,
  ]);

  async function handleUpdateSearch() {
    if (!activeSearchId) return;

    try {
      await updateSearch(activeSearchId, {
        filters: tableFilters.filters,
        search: tableFilters.searchValue || undefined,
      });
      // Active search ID remains the same, just updated
      // The hasActiveSearchChanged will automatically become false after the saved search is updated
    } catch (error) {
      console.error('Failed to update search:', error);
    }
  }

  function handleAllOrdersClick() {
    // Check if we're already on "All Orders" (no active search)
    if (activeSearchId === null && !tableFilters.hasActiveFilters) {
      return; // Already on "All Orders" with no filters, no need to reload
    }

    // Clear activeSearchId first to prevent button flash
    setActiveSearchId(null);
    // Then clear filters and search
    tableFilters.clearFilters();
    // Trigger refetch with cleared filters/search - React Query will automatically refetch when queryParams change
    // The loading state (isFetching) will be shown automatically
    refetchTableData();
  }

  return (
    <div className="p-6 space-y-4">
      <SearchBar
        placeholder="Search customers"
        value={tableFilters.searchValue}
        searchValue={tableFilters.searchValue}
        onChange={value => {
          tableFilters.setSearchValue(value);
          // Don't clear activeSearchId - let hasActiveSearchChanged handle the update button
        }}
        onFilter={() => setFilterOpen(true)}
        onSettings={() => setPreferencesOpen(true)}
        onRefresh={handleRefresh}
        showRefresh
        showFilter
        showSettings
        showExport
        filtersApplied={tableFilters.hasActiveFilters}
        filterFieldsApplied={tableFilters.hasFilterFieldsApplied}
        onClearSearch={handleClearSearch}
        onSaveSearch={handleSaveSearch}
        onUpdateSearch={handleUpdateSearch}
        onDeleteSearch={
          activeSearchId
            ? () => setDeleteSearchConfirmId(activeSearchId)
            : undefined
        }
        activeSearchId={activeSearchId}
        showUpdateButton={hasActiveSearchChanged}
        onExport={() => setExportOpen(true)}
      />

      <SavedSearches
        title="All Customers"
        savedSearches={savedSearches}
        activeSearchId={activeSearchId || undefined}
        onLoadSearch={handleLoadSearch}
        onDeleteSearch={searchId => setDeleteSearchConfirmId(searchId)}
        onEditSearch={handleEditSearch}
        onAllOrdersClick={handleAllOrdersClick}
      />
      <FiltersModal
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        fields={filterFields}
        initialValues={tableFilters.filters}
        onApply={handleFilterApply}
      />

      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        columns={exportColumns}
        onExport={(format, selected) => {
          console.log('Export requested:', format, selected);
          // TODO: implement export functionality (API or client-side)
        }}
      />

      <SaveFiltersModal
        open={saveFiltersOpen}
        onClose={() => {
          setSaveFiltersOpen(false);
          setEditingSearchId(null);
        }}
        onSave={handleSaveFilterName}
        initialName={
          editingSearchId
            ? savedSearches.find(s => s.id === editingSearchId)?.name
            : undefined
        }
        isDuplicateName={name =>
          isDuplicateName(name, editingSearchId || undefined)
        }
      />

      <PreferencesModal
        open={preferencesOpen}
        onClose={() => setPreferencesOpen(false)}
        items={preferenceItems}
        initialPreferences={preferences}
        onApply={handlePreferencesApply}
      />

      <ConfirmationModal
        open={deleteSearchConfirmId !== null}
        onClose={() => setDeleteSearchConfirmId(null)}
        onConfirm={handleConfirmDeleteSearch}
        title="Delete saved search"
        message="Are you sure you want to delete this saved search? This cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
      />

      <CustomersTable
        data={tableData?.items || []}
        loading={isLoadingData || isFetchingData || isLoadingFilters}
        error={dataError}
        pagination={
          tableData
            ? {
                page: tableData.page,
                limit: tableData.limit,
                total: tableData.total,
                totalPages: tableData.totalPages,
                hasNext: tableData.hasNext,
                hasPrev: tableData.hasPrev,
                onPageChange: tableFilters.setPage,
                onLimitChange: tableFilters.setLimit,
              }
            : undefined
        }
      />
    </div>
  );
};

export default AllBusiness;
