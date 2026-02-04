import { useState } from 'react';

import SearchBar from '@/components/dashboard/table/search-bar';
import FiltersModal from '@/components/dashboard/modals/filter-modal';
import ExportModal from '@/components/dashboard/modals/export-modal';
import SaveFiltersModal from '@/components/dashboard/modals/save-filters-modal';
import PreferencesModal from '@/components/dashboard/modals/preferences-modal';
import type { FilterField } from '@glen-raven/shared';
import { useSavedSearches } from '@glen-raven/shared';
import SavedSearches from '@/components/dashboard/table/saved-searches';
import CustomersTable from '@/components/dashboard/table/customers-table';

const filterFields: FilterField[] = [
  {
    key: 'orderId',
    label: 'Order ID',
    type: 'select-component',
    placeholder: 'Select',
    options: [
      { value: '1', label: 'ORD-001' },
      { value: '2', label: 'ORD-002' },
      { value: '3', label: 'ORD-003' },
    ],
  },
  {
    key: 'customerId',
    label: 'Customer ID',
    type: 'select-component',
    placeholder: 'Select',
    options: [
      { value: '1', label: 'CUST-001' },
      { value: '2', label: 'CUST-002' },
      { value: '3', label: 'CUST-003' },
    ],
  },
  {
    key: 'customerName',
    label: 'Customer Name',
    type: 'multiselect',
    placeholder: 'Select',
    options: [
      { value: 'initech', label: 'Initech' },
      { value: 'acme', label: 'Acme corporation' },
      { value: 'abc', label: 'ABC textiles' },
      { value: 'textiles', label: 'Textiles' },
      { value: 'ks', label: 'KS Corporation' },
    ],
  },
  {
    key: 'postalCode',
    label: 'Postal Code',
    type: 'input',
    placeholder: '40041',
  },
  {
    key: 'status',
    label: 'Status',
    type: 'select-component',
    placeholder: 'Select status',
    options: [
      { value: 'pending', label: 'Pending' },
      { value: 'shipped', label: 'Shipped' },
      { value: 'delivered', label: 'Delivered' },
    ],
  },
  {
    key: 'orderDate',
    label: 'Order Date',
    type: 'date',
  },
];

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
const AllCustomers = () => {
  const [filterOpen, setFilterOpen] = useState(false);
  const [saveFiltersOpen, setSaveFiltersOpen] = useState(false);
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const [filters, setFilters] = useState<Record<string, string | string[]>>({});
  const [searchValue, setSearchValue] = useState('');
  const [editingSearchId, setEditingSearchId] = useState<string | null>(null);
  const [preferences, setPreferences] = useState<Record<string, boolean>>({
    orderId: true,
    customerId: false,
    customerName: false,
    postalCode: false,
    address: false,
    orderTotal: false,
    status: false,
    orderDate: false,
  });

  // Use the saved searches hook
  const {
    savedSearches,
    saveSearch,
    updateSearch,
    deleteSearch,
    loadSearch,
    isDuplicateName,
  } = useSavedSearches({
    tableType: 'customers',
    filterFields,
  });

  function handlePreferencesApply(prefs: Record<string, boolean>) {
    setPreferences(prefs);
    setPreferencesOpen(false);
    console.log('Preferences applied:', prefs);
    // TODO: Save preferences to localStorage or API
  }

  const [exportOpen, setExportOpen] = useState(false);

  function handleFilterApply(values: Record<string, string | string[]>) {
    setFilters(values);
    setFilterOpen(false);
    console.log('Filters applied:', values);
    // TODO: Apply filters to table/API call
  }

  const filtersApplied = Object.values(filters).some(v => {
    if (Array.isArray(v)) return v.length > 0;
    return v !== undefined && v !== null && String(v) !== '';
  });

  function handleClearSearch() {
    setFilters({});
    console.log('Cleared filters');
  }

  function handleSaveSearch() {
    setEditingSearchId(null);
    setSaveFiltersOpen(true);
  }

  function handleSaveFilterName(filterName: string) {
    if (editingSearchId) {
      // Update existing search
      const result = updateSearch(editingSearchId, {
        name: filterName,
        filters,
      });
      if (result.success) {
        setSaveFiltersOpen(false);
        setEditingSearchId(null);
      } else {
        console.error('Failed to update search:', result.error);
        // TODO: Show error message to user
      }
    } else {
      // Create new search
      const result = saveSearch(filterName, filters);
      if (result.success) {
        setSaveFiltersOpen(false);
      } else {
        console.error('Failed to save search:', result.error);
        // TODO: Show error message to user
      }
    }
  }

  function handleLoadSearch(searchId: string) {
    const loadedFilters = loadSearch(searchId);
    if (loadedFilters) {
      setFilters(loadedFilters);
      // TODO: Apply filters to table/API call
    }
  }

  function handleDeleteSearch(searchId: string) {
    deleteSearch(searchId);
  }

  function handleEditSearch(searchId: string) {
    const search = savedSearches.find(s => s.id === searchId);
    if (search) {
      setFilters(search.filters);
      setEditingSearchId(searchId);
      setSaveFiltersOpen(true);
    }
  }

  return (
    <div className="p-6 space-y-4">
      <SearchBar
        placeholder="Search orders"
        value={searchValue}
        onChange={setSearchValue}
        onFilter={() => setFilterOpen(true)}
        onSettings={() => setPreferencesOpen(true)}
        showRefresh
        showFilter
        showSettings
        showExport
        filtersApplied={filtersApplied}
        onClearSearch={handleClearSearch}
        onSaveSearch={handleSaveSearch}
        onExport={() => setExportOpen(true)}
      />

      <SavedSearches
        title="All Customers"
        savedSearches={savedSearches}
        onLoadSearch={handleLoadSearch}
        onDeleteSearch={handleDeleteSearch}
        onEditSearch={handleEditSearch}
      />
      <FiltersModal
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        fields={filterFields}
        initialValues={filters}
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

      <CustomersTable />
    </div>
  );
};

export default AllCustomers;
