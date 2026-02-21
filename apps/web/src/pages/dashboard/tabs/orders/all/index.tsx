import { useState, useMemo, useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import SearchBar from '@/components/dashboard/table/search-bar';
import FiltersModal from '@/components/dashboard/modals/filter-modal';
import ExportModal from '@/components/dashboard/modals/export-modal';
import SaveFiltersModal from '@/components/dashboard/modals/save-filters-modal';
import PreferencesModal from '@/components/dashboard/modals/preferences-modal';
import ConfirmationModal from '@/components/dashboard/modals/confirmation';
import {
  useSavedSearches,
  useTableFilters,
  useOrderSearch,
  orderSearchKeys,
  useFilterFields,
  useTabsStore,
  ORDER_TABLE_FIELDS,
  ORDER_SORT_FIELD_MAP,
  formatDate,
  formatStatus,
  type OrderSearchFilterItem,
  type OrderSearchSortItem,
  formatCurrency,
} from '@glen-raven/shared';
import SavedSearches from '@/components/dashboard/table/saved-searches';
import OrdersTable, {
  ORDER_TABLE_PREFERENCE_ITEMS,
} from '@/components/dashboard/table/orders-table';

type OrderRow = {
  'Order ID': string;
  'Customer ID': string;
  'Customer Name': string;
  'Preferred DC': string;
  'Order Total': string;
  Status: string;
  'Order Date': string;
};

const exportColumns = [
  { key: 'orderId', label: 'Order ID' },
  { key: 'customerName', label: 'Customer Name' },
  { key: 'servingDc', label: 'Serving DC' },
  { key: 'orderValue', label: 'Order Value' },
  { key: 'status', label: 'Status' },
];
/** Map OpenSearch order hit to table OrderRow. Prefers customer* and customer.customerId; fallback to billTo. */
function mapOrderToRow(raw: any): OrderRow {
  const customerNameFromCustomer = [
    raw?.customerFirstName,
    raw?.customerLastName,
  ]
    .filter(Boolean)
    .join(' ')
    .trim();
  const customerName = customerNameFromCustomer || '';
  const orderDateRaw = raw.orderDate ?? raw.indexedAt;
  const orderDateFormatted =
    orderDateRaw != null && orderDateRaw !== ''
      ? formatDate(orderDateRaw, { includeTime: true })
      : '';
  const orderTotal =
    raw.totalAmount != null && raw.totalAmount !== ''
      ? formatCurrency(Number(raw.totalAmount))
      : '';
  return {
    'Order ID': raw.orderNo ?? '-',
    'Customer ID': raw.customer?.customerId ?? '-',
    'Customer Name': customerName,
    'Preferred DC': raw.preferredDc ?? '-',
    'Order Total': orderTotal,
    Status: formatStatus(raw.paymentStatus ?? raw.status),
    'Order Date': orderDateFormatted,
  };
}

const AllOrders = () => {
  const queryClient = useQueryClient();
  const tableType = 'orders';
  const getTabData = useTabsStore(s => s.getTabData);
  const updateTabData = useTabsStore(s => s.updateTabData);

  // Fetch filter fields from API
  const { data: filterFields = [], isLoading: isLoadingFilters } =
    useFilterFields(tableType);

  // Use table filters hook (manages search, pagination; filters not sent to OpenSearch)
  const tableFilters = useTableFilters(tableType);

  // Apply initialSearch from tab data when opened from dashboard search (once on mount)
  useEffect(() => {
    const tabData = getTabData('orders');
    const initialSearch = tabData?.initialSearch as string | undefined;
    if (initialSearch != null && initialSearch !== '') {
      tableFilters.setFiltersAndSearch({}, initialSearch);
      updateTabData('orders', { initialSearch: undefined });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once on mount only
  }, []);

  // Cursor-based pagination: UI stores cursor and cursorStack; no page/offset
  const [requestCursor, setRequestCursor] = useState<
    (string | number)[] | null
  >(null);
  const [cursorStack, setCursorStack] = useState<
    ((string | number)[] | null)[]
  >([]);

  // Reset cursor when search, filters, or sort change (server is stateless)
  useEffect(() => {
    setRequestCursor(null);
    setCursorStack([]);
  }, [
    tableFilters.debouncedSearch,
    tableFilters.filters,
    tableFilters.sortBy,
    tableFilters.sortOrder,
  ]);

  // Convert UI filters to API format: [{ field, op, value }]
  const orderFilters = useMemo((): OrderSearchFilterItem[] => {
    const f = tableFilters.filters;
    if (!f || Object.keys(f).length === 0) return [];
    return Object.entries(f).reduce<OrderSearchFilterItem[]>(
      (acc, [field, value]) => {
        if (value === undefined || value === null || value === '') return acc;
        if (Array.isArray(value)) {
          if (value.length === 0) return acc;
          acc.push({ field, op: 'in', value });
        } else {
          acc.push({ field, op: 'eq', value: String(value) });
        }
        return acc;
      },
      []
    );
  }, [tableFilters.filters]);

  // Build sort for API: [{ field, direction }]. Map UI sortBy to API field.
  const orderSort = useMemo((): OrderSearchSortItem[] | undefined => {
    const by = tableFilters.sortBy;
    const order = tableFilters.sortOrder;
    if (!by) return undefined;
    const field = ORDER_SORT_FIELD_MAP[by] ?? by;
    return [{ field, direction: order }];
  }, [tableFilters.sortBy, tableFilters.sortOrder]);

  // OpenSearch: cursor-based, no page/offset. Debounce 500ms, min 3 chars for search.
  const {
    items: orderSearchItems = [],
    total: orderTotal = 0,
    nextCursor,
    hasMore,
    isLoading: isLoadingData,
    isFetching: isFetchingData,
    error: dataError,
    refetch: refetchTableData,
  } = useOrderSearch({
    text: tableFilters.debouncedSearch,
    cursor: requestCursor,
    limit: tableFilters.limit,
    allowEmpty: true,
    debounceMs: 500,
    minChars: 3,
    filters: orderFilters.length > 0 ? orderFilters : undefined,
    sort: orderSort,
    returnFields: ORDER_TABLE_FIELDS,
  });

  const tableData = useMemo(() => {
    const items = (orderSearchItems ?? []).map(mapOrderToRow);
    const hasPrev = cursorStack.length > 0;
    const limit = tableFilters.limit;
    const total = orderTotal ?? 0;
    const totalPages = total === 0 ? 0 : Math.max(1, Math.ceil(total / limit));
    const currentPage = items.length === 0 ? 0 : cursorStack.length + 1;
    return {
      items,
      total: orderTotal,
      limit: tableFilters.limit,
      hasNext: hasMore,
      hasPrev,
      cursorMode: true as const,
      cursorCurrentPage: currentPage,
      cursorTotalPages: totalPages,
      onNext: () => {
        setCursorStack(s => [...s, requestCursor]);
        setRequestCursor(nextCursor ?? null);
      },
      onPrev: () => {
        if (cursorStack.length === 0) return;
        const prev = cursorStack[cursorStack.length - 1];
        setCursorStack(s => s.slice(0, -1));
        setRequestCursor(prev);
      },
      onLimitChange: tableFilters.setLimit,
    };
  }, [
    orderSearchItems,
    orderTotal,
    tableFilters.limit,
    hasMore,
    cursorStack.length,
    requestCursor,
    nextCursor,
    tableFilters.setLimit,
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
  const [preferences, setPreferences] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      ORDER_TABLE_PREFERENCE_ITEMS.map(item => [item.key, true])
    )
  );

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
    tableFilters.clearFilters();
    setActiveSearchId(null);
    setRequestCursor(null);
    setCursorStack([]);
    refetchTableData();
  }

  function handleRefresh() {
    // Invalidate other pages' cache (no refetch) so navigating to them will call the API; then refetch current page once
    queryClient.invalidateQueries({
      queryKey: orderSearchKeys.all,
      refetchType: 'none',
    });
    refetchTableData();
  }

  function handleSaveSearch() {
    setEditingSearchId(null);
    setSaveFiltersOpen(true);
  }

  async function handleSaveFilterName(filterName: string) {
    try {
      if (editingSearchId) {
        // Update existing search
        await updateSearch(editingSearchId, {
          name: filterName,
          filters: tableFilters.filters,
          search: tableFilters.searchValue || undefined,
        });
        setSaveFiltersOpen(false);
        setEditingSearchId(null);
        setActiveSearchId(editingSearchId);
      } else {
        // Create new search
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
      // TODO: Show error message to user
    }
  }

  function handleLoadSearch(searchId: string) {
    if (activeSearchId === searchId) return;

    const loadedData = loadSearch(searchId);
    if (loadedData) {
      setActiveSearchId(searchId);
      tableFilters.setFiltersAndSearch(loadedData.filters, loadedData.search);
      setRequestCursor(null);
      setCursorStack([]);
    }
  }

  async function handleDeleteSearch(searchId: string) {
    try {
      const wasActive = activeSearchId === searchId;

      // Delete the search (this will automatically remove it from the savedSearches list via React Query)
      await deleteSearch(searchId);

      if (wasActive) {
        setActiveSearchId(null);
        tableFilters.clearFilters();
        setRequestCursor(null);
        setCursorStack([]);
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
      // because React Query will refetch and update the savedSearches list
    } catch (error) {
      console.error('Failed to update search:', error);
      // TODO: Show error message to user
    }
  }

  function handleAllOrdersClick() {
    if (activeSearchId === null && !tableFilters.hasActiveFilters) return;

    setActiveSearchId(null);
    tableFilters.clearFilters();
    setRequestCursor(null);
    setCursorStack([]);
    refetchTableData();
  }

  return (
    <div className="p-6 space-y-4">
      <SavedSearches
        title="All Orders"
        savedSearches={savedSearches}
        activeSearchId={activeSearchId || undefined}
        onLoadSearch={handleLoadSearch}
        onDeleteSearch={searchId => setDeleteSearchConfirmId(searchId)}
        onEditSearch={handleEditSearch}
        onAllOrdersClick={handleAllOrdersClick}
      />

      <SearchBar
        placeholder="Search orders"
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
        items={ORDER_TABLE_PREFERENCE_ITEMS}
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

      <OrdersTable
        data={tableData?.items || []}
        loading={isLoadingData || isFetchingData || isLoadingFilters}
        error={dataError}
        pagination={tableData ? tableData : undefined}
        sortBy={tableFilters.sortBy}
        sortOrder={tableFilters.sortOrder}
        onSortChange={tableFilters.setSortBy}
        columnVisibility={preferences}
        onRetry={refetchTableData}
      />
    </div>
  );
};

export default AllOrders;
