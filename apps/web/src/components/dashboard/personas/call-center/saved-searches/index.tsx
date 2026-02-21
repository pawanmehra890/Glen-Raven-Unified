import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, SearchX } from 'lucide-react';
import DashboardCard, {
  CardSecondaryText,
} from '@/components/dashboard/DashboardCard';
import {
  useLandingPageSavedSearches,
  searchDataToFilters,
} from '@glen-raven/shared';

const SavedSearches = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState<'orders' | 'customers'>('orders');
  const {
    data: savedSearches,
    isLoading,
    error,
    refetch,
  } = useLandingPageSavedSearches();

  const processedItems =
    savedSearches?.map(item => ({
      id: item.SavedSearchKey,
      label: item.SearchName,
      context: item.SearchContext,
      searchData: item.SearchData,
    })) ?? [];

  const orders = processedItems.filter(item => item.context === 'order');
  const customers = processedItems.filter(item => item.context === 'customer');

  const items = tab === 'orders' ? orders : customers;

  const handleRunSearch = (item: (typeof items)[0]) => {
    try {
      const filters = searchDataToFilters(item.searchData);

      // Navigate to the appropriate page with the filters
      const searchParams = new URLSearchParams();
      if (item.context === 'order') {
        // Add filters as query params
        Object.entries(filters).forEach(([key, value]) => {
          if (value) {
            searchParams.set(key, String(value));
          }
        });
        navigate(`/dashboard/orders/all?${searchParams.toString()}`);
      } else if (item.context === 'customer') {
        Object.entries(filters).forEach(([key, value]) => {
          if (value) {
            searchParams.set(key, String(value));
          }
        });
        navigate(`/dashboard/customers/all?${searchParams.toString()}`);
      }
    } catch (err) {
      console.error('Failed to parse saved search:', err);
    }
  };

  return (
    <DashboardCard
      title="Saved Searches"
      showViewAll={false}
      wrapperClassName="w-full"
    >
      <div className="self-stretch flex flex-col justify-start items-start gap-4">
        <div className="w-full border-b border-gray-100">
          <nav className="flex gap-6 -mb-px">
            <button
              onClick={() => setTab('orders')}
              className={`pb-3 text-sm font-medium transition-colors duration-200 ease-in-out ${
                tab === 'orders'
                  ? 'text-tertiary border-b-2 border-tertiary'
                  : 'text-gray-500 hover:text-tertiary/80 hover:border-b-2 hover:border-tertiary/80'
              } cursor-pointer focus:outline-none`}
            >
              Orders
            </button>

            <button
              onClick={() => setTab('customers')}
              className={`pb-3 text-sm font-medium transition-colors duration-200 ease-in-out ${
                tab === 'customers'
                  ? 'text-tertiary border-b-2 border-tertiary'
                  : 'text-gray-500 hover:text-tertiary/80 hover:border-b-2 hover:border-tertiary/80'
              } cursor-pointer focus:outline-none`}
            >
              Customers
            </button>
          </nav>
        </div>

        <div className="w-full">
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <div className="w-6 h-6 border-2 border-gray-200 border-t-tertiary rounded-full animate-spin" />
              <span className="ml-2 text-sm text-gray-500"></span>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center py-8 px-4 text-center">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-red-50 text-red-600 mb-3">
                <AlertCircle className="w-6 h-6" aria-hidden />
              </div>
              <p className="text-sm font-medium text-gray-900 mb-4">
                Couldn’t load saved searches
              </p>
              <button
                type="button"
                onClick={() => refetch()}
                className="text-sm font-medium text-tertiary hover:underline focus:outline-none focus:ring-2 focus:ring-tertiary/20 rounded cursor-pointer"
              >
                Try again
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 px-4 text-center">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 text-gray-400 mb-3">
                <SearchX className="w-6 h-6" aria-hidden />
              </div>
              <p className="text-sm font-medium text-gray-900 mb-1">
                No saved searches
              </p>
            </div>
          ) : (
            <ul className="flex flex-col gap-4">
              {items.map(it => (
                <li key={it.id} className="flex items-center justify-between">
                  <div className="flex-1">
                    <CardSecondaryText color="text-grey-500 text-sm">
                      {it.label}
                    </CardSecondaryText>
                  </div>
                  <button
                    onClick={() => handleRunSearch(it)}
                    className="text-sm text-tertiary cursor-pointer hover:underline focus:outline-none"
                  >
                    Run
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </DashboardCard>
  );
};

export default SavedSearches;
