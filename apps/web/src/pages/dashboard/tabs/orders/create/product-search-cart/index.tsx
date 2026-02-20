import { useState, useEffect, useCallback } from 'react';
import { OrderPageHeader } from '@/components/dashboard/order-tracking';
import SearchCommand from '@/components/dashboard/search/search-command';
import {
  ProductSearchCommandCard,
  type ProductSearchItem,
} from '@/components/dashboard/product-cards/product-search-card';
import { ArchiveIcon } from '@/assets/icons';
import { useTabsStore } from '@glen-raven/shared';
import { useOrderDataStore } from '@glen-raven/shared/stores/order';
import { useGetCompleteItemList } from '@glen-raven/shared/hooks/orders';
import { getTabContent } from '@/utils/tabContentMap';

const ProductSearchCart = () => {
  const { activeTabId, updateTabContent } = useTabsStore();
  const { currentOrderId, getCustomerSelect } = useOrderDataStore();
  const customerSelect = currentOrderId
    ? getCustomerSelect(currentOrderId)
    : undefined;
  const customerData = customerSelect?.customer as
    | { customerId?: string }
    | undefined;
  const [productList, setProductList] = useState<ProductSearchItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const MIN_SEARCH_CHARS = 3;

  const buildPayload = useCallback(
    (barCodeData: string) => ({
      GRBFFGetCompleteItem: {
        CallingOrganizationCode: 'TV',
        Currency: 'USD',
        ItemIDQryType: 'FLIKE',
        CustomerInformation: {
          CustomerID: customerData?.customerId || '',
        },
        BarCode: {
          BarCodeData: barCodeData,
          BarCodeDataQryType: 'LIKE',
          BarCodeType: 'Item',
          ContextualInfo: {
            EnterpriseCode: 'TV',
            OrganizationCode: 'TV',
          },
        },
      },
    }),
    [customerData?.customerId]
  );

  // API hook for fetching products
  const { mutate: fetchProducts, isSubmitting: isLoadingProducts } =
    useGetCompleteItemList({
      onSuccess: response => {
        console.log('Products fetched:', response);
        // Transform API format to UI format
        const products = response.items.map(item => {
          const savings = (item.originalPrice || 0) - (item.currentPrice || 0);
          const savingsPercent =
            item.originalPrice > 0
              ? Math.round((savings / item.originalPrice) * 100)
              : 0;

          return {
            id: item.id,
            productId: item.itemId,
            productName: item.name,
            size: item.size || item.packSize || 'Standard pack',
            colour: item.color || 'N/A',
            currentPriceRange: {
              from: item.currentPrice.toFixed(2),
              to: item.currentPrice.toFixed(2),
            },
            originalPriceRange:
              item.originalPrice > 0
                ? {
                    from: item.originalPrice.toFixed(2),
                    to: item.originalPrice.toFixed(2),
                  }
                : undefined,
            saveAmount: savingsPercent > 0 ? savings.toFixed(2) : undefined,
            savePercentage:
              savingsPercent > 0 ? savingsPercent.toString() : undefined,
            unitLabel: item.unitLabel || item.uom,
            detail: {
              title: item.name,
              sku: item.sku || item.itemId,
              description: item.description,
              sidemarks: item.sidemarks || [],
              mainImage:
                item.images?.[0] ||
                item.imageUrl ||
                'https://via.placeholder.com/800x600',
              thumbnails: item.images || (item.imageUrl ? [item.imageUrl] : []),
              priceTiers: item.priceTiers || [],
              discountLabel:
                savingsPercent > 0 ? `-${savingsPercent}%` : undefined,
              originalPriceRange:
                item.originalPrice > 0
                  ? `$${item.originalPrice.toFixed(2)}`
                  : undefined,
              currentPriceRange: `$${item.currentPrice.toFixed(2)}`,
              unitLabel: item.unitLabel || item.uom,
            },
          };
        });
        setProductList(products as any);
      },
      onError: error => {
        console.error('Error fetching products:', error);
      },
    });

  // Fetch products when search has 3+ chars (debounced)
  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (trimmed.length < MIN_SEARCH_CHARS) {
      setProductList([]);
      return;
    }
    const t = setTimeout(() => {
      fetchProducts(buildPayload(trimmed));
    }, 300);
    return () => clearTimeout(t);
  }, [searchQuery, customerData?.customerId, buildPayload]);

  return (
    <>
      <div className="w-full min-h-screen bg-splashbg flex flex-col">
        <OrderPageHeader />

        {/* Search command + popover results */}
        <div className="px-[24px] py-4 flex ">
          <div className="w-full max-w-[550px]">
            <SearchCommand<ProductSearchItem>
              items={productList}
              CardComponent={ProductSearchCommandCard}
              value={searchQuery}
              onChange={setSearchQuery}
              minLength={MIN_SEARCH_CHARS}
              meetsMinChars={(searchQuery?.trim()?.length ?? 0) >= MIN_SEARCH_CHARS}
              isLoading={isLoadingProducts}
              onSelect={item => {
                console.log('Selected product', item);
                // When a product is selected, open product-cart-details
                // in the SAME tab (draft order), keeping the tab title.
                const tabId = activeTabId;
                const content = getTabContent('product-cart-details');

                if (content && tabId) {
                  updateTabContent(tabId, content);
                }
              }}
              filterFn={() => true}
              placeholder={
                isLoadingProducts
                  ? 'Loading products...'
                  : 'Search Product'
              }
              title=""
              emptyMessage={
                isLoadingProducts
                  ? 'Loading...'
                  : (searchQuery?.trim()?.length ?? 0) >= MIN_SEARCH_CHARS
                    ? 'No products found'
                    : ''
              }
              contentWidth={550}
              buttonInside={true}
            />
          </div>
        </div>
        {/* Centered empty state */}

        <div className="flex-1 flex flex-col items-center justify-center px-4 text-center min-h-0">
          <ArchiveIcon color="#D1D5DB" width={50} height={50} />
          <p className="mt-3 text-sm text-[#617589]">
            {isLoadingProducts
              ? 'Loading products...'
              : 'Start by searching and adding products to cart'}
          </p>
        </div>
      </div>
    </>
  );
};

export default ProductSearchCart;
