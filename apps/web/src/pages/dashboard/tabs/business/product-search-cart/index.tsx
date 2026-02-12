import { useState, useEffect } from 'react';
import { OrderHeader } from '@/components/dashboard/order-tracking';
import DeliverToDetails, {
  type DeliverToDetailsData,
} from '@/components/dashboard/customer-select/deliver-to-details';
import FulfillMethod, {
  type FulfillmentMethodData,
} from '@/components/dashboard/customer-select/fullfill-method';
import SearchCommand from '@/components/dashboard/search/search-command';
import {
  ProductSearchCommandCard,
  type ProductSearchItem,
} from '@/components/dashboard/product-cards/product-search-card';
import { ArchiveIcon } from '@/assets/icons';
import { useTabsStore, useOrderStore } from '@glen-raven/shared';
import { useGetCompleteItemList } from '@glen-raven/shared/hooks/orders';
import { getTabContent } from '@/utils/tabContentMap';

const defaultFulfillmentMethodData: FulfillmentMethodData = {
  label: 'Update Fulfillment Method',
  options: [
    {
      value: 'shipping',
      title: 'Shipping',
      description: 'Ship directly to the customer’s saved address',
    },
    {
      value: 'pickup',
      title: 'Pickup',
      description: 'Customer will pickup from a local store',
    },
    {
      value: 'dropship',
      title: 'Request Dropship from Vendor',
      description: 'Ship directly from vendor to customer',
    },
  ],
};
const fulfillMethodData: FulfillmentMethodData = defaultFulfillmentMethodData;

const ProductSearchCart = () => {
  const { activeTabId, updateTabContent } = useTabsStore();
  const { currentOrder, customerData, addressData } = useOrderStore();
  const [productList, setProductList] = useState<ProductSearchItem[]>([]);

  // API hook for fetching products
  const { mutate: fetchProducts, isSubmitting: isLoadingProducts } = useGetCompleteItemList({
    onSuccess: (response) => {
      console.log('Products fetched:', response);
      // Transform API format to UI format
      const products = response.items.map((item) => {
        const savings = (item.originalPrice || 0) - (item.currentPrice || 0);
        const savingsPercent = item.originalPrice > 0 
          ? Math.round((savings / item.originalPrice) * 100) 
          : 0;
        
        return {
          id: item.id,
          productId: item.itemId,
          productName: item.name,
          size: item.size || item.packSize || 'Standard pack',
          colour: item.color || 'N/A',
          currentPriceRange: `$${item.currentPrice.toFixed(2)}`,
          originalPriceRange: item.originalPrice > 0 ? `$${item.originalPrice.toFixed(2)}` : undefined,
          saveText: savingsPercent > 0 
            ? `Save up to $${savings.toFixed(2)} (${savingsPercent}%)` 
            : undefined,
          unitLabel: item.unitLabel || item.uom,
          detail: {
            title: item.name,
            sku: item.sku || item.itemId,
            description: item.description,
            sidemarks: item.sidemarks || [],
            mainImage: item.images?.[0] || item.imageUrl || 'https://via.placeholder.com/800x600',
            thumbnails: item.images || (item.imageUrl ? [item.imageUrl] : []),
            priceTiers: item.priceTiers || [],
            discountLabel: savingsPercent > 0 ? `-${savingsPercent}%` : undefined,
            originalPriceRange: item.originalPrice > 0 ? `$${item.originalPrice.toFixed(2)}` : undefined,
            currentPriceRange: `$${item.currentPrice.toFixed(2)}`,
            unitLabel: item.unitLabel || item.uom,
          },
        };
      });
      setProductList(products as any);
    },
    onError: (error) => {
      console.error('Error fetching products:', error);
    },
  });

  // Fetch products when component mounts
  useEffect(() => {
    fetchProducts({
      GRBFFGetCompleteItem: {
        CallingOrganizationCode: 'GlenRaven',
        Currency: 'USD',
        ItemIDQryType: 'CONTAINS',
        CustomerInformation: {
          CustomerID: customerData?.customerId || '',
        },
        BarCode: {
          BarCodeData: '', // Empty = fetch all products
          BarCodeDataQryType: 'CONTAINS',
          BarCodeType: '',
          ContextualInfo: {
            EnterpriseCode: 'GlenRaven',
            OrganizationCode: 'GlenRaven',
          },
        },
      },
    });
  }, [customerData?.customerId]); // Fetch when customer changes

  // Prepare data for OrderHeader from store (or fallback to defaults)
  const orderHeaderData = {
    customerName: customerData?.customerName || 'Guest Customer',
    customerTags: customerData?.customerTags || [
      { label: 'Active', variant: 'active' as const },
    ],
    paymentTerms: currentOrder?.paymentTerms || 'Net 30',
    orderNumber: currentOrder?.orderNo || 'Draft',
    poNumber: currentOrder?.poNumber || 'N/A',
    orderStatus: currentOrder?.orderStatus || 'draft',
    orderDate: currentOrder?.orderDate || new Date(),
    contactDetails: customerData?.contactDetails || [],
    customerNotes: customerData?.customerNotes || [],
    orderNotes: customerData?.contactDetails || [],
  };

  // Prepare deliver to data from store
  const deliverToDetailsData: DeliverToDetailsData = {
    address: addressData?.shipToAddress
      ? `${addressData.shipToAddress.addressLine1}${addressData.shipToAddress.addressLine2 ? ', ' + addressData.shipToAddress.addressLine2 : ''}, ${addressData.shipToAddress.city}, ${addressData.shipToAddress.state}, ${addressData.shipToAddress.country}, ${addressData.shipToAddress.zipCode}`
      : '123, Street Wall, Bay Wood, New York, DC, USA, 10001', // Default fallback
  };

  return (
    <>
      <div className="w-full min-h-screen bg-splashbg flex flex-col">
        {/* Header Section */}

        <OrderHeader
          customerName={orderHeaderData.customerName}
          customerTags={orderHeaderData.customerTags}
          poNumber={orderHeaderData.poNumber}
          paymentTerms={orderHeaderData.paymentTerms}
          contactDetails={orderHeaderData.contactDetails}
          customerNotes={orderHeaderData.customerNotes}
          orderNumber={orderHeaderData.orderNumber}
          orderStatus={orderHeaderData.orderStatus as any}
          orderDate={orderHeaderData.orderDate}
          orderNotes={orderHeaderData.orderNotes}
        />

        {/* Deliver to + fulfillment */}
        <div className="py-[9px] px-[24px] flex items-center justify-between border-b border-border">
          <DeliverToDetails data={deliverToDetailsData} />
          <FulfillMethod data={fulfillMethodData} />
        </div>

        {/* Search command + popover results */}
        <div className="px-[24px] py-4 flex ">
          <div className="w-full max-w-[550px]">
            <SearchCommand<ProductSearchItem>
              items={productList}
              CardComponent={ProductSearchCommandCard}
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
              filterFn={(item, query) => {
                const q = query.toLowerCase();
                return (
                  item.productName?.toLowerCase().includes(q) ||
                  item.productId?.toLowerCase().includes(q) ||
                  item.size?.toLowerCase().includes(q) ||
                  item.colour?.toLowerCase().includes(q) ||
                  false
                );
              }}
              placeholder={isLoadingProducts ? 'Loading products...' : 'Search Product'}
              title=""
              emptyMessage={isLoadingProducts ? 'Loading...' : 'Start typing to search products...'}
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
