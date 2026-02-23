import React, { useState, useRef, useCallback } from 'react';
import { ArrowOutwardIcon } from '@/assets/icons';
import {
  type OrderProductDetailProps,
  QuantityAndActions,
} from '@/components/dashboard/product-cards/product-cart-details';
import ProductImage from '@/components/dashboard/product-cards/product-image';
import { cn } from '@/lib/utils';
import { useOrderDataStore } from '@glen-raven/shared/stores/order';
import { useTabsStore, formatCurrency } from '@glen-raven/shared';
import {
  useGetFulfillmentOptionsWrapperService,
  useReserveAvailableInventoryEx,
  useModifyFulfillmentOptions,
} from '@glen-raven/shared/hooks/orders';
import type {
  GetFulfillmentOptionsWrapperServiceResponse,
  ReserveAvailableInventoryExResponse,
  ModifyFulfillmentOptionsResponse,
} from '@glen-raven/shared/types/orders';
import { getTabContent } from '@/utils/tabContentMap';

const MIN_VALID_QUANTITY = 0.1;
const CART_TAB_KEY = 'cart-in-products';

// Fulfillment option from API – Pick (PICK), Ship (SHP), Delivery (DEL)
type FulfillmentOption = {
  deliveryMethod: string;
  optionNo: string;
  tagNumber?: string;
  shipNode?: string;
  batchNo?: string;
  isUnavailable?: string;
};

const DELIVERY_METHOD_LABELS: Record<string, string> = {
  SHP: 'Ship',
  PICK: 'Pick',
  DEL: 'Delivery',
};

// Helper to build ShipToAddress payload for GetFulfillmentOptionsWrapperService
const buildShipToAddressForFulfillment = (
  addressData: any,
  customerData: any
) => {
  const fullName = customerData?.customerName || '';
  const [firstName, ...rest] = fullName.split(' ');
  const lastName = rest.join(' ');

  return {
    AddressLine1:
      addressData?.shipToAddress?.addressLine1 || '21292 FLIPPIN RD',
    AddressLine2: addressData?.shipToAddress?.addressLine2 || '',
    City: addressData?.shipToAddress?.city || 'WARSAW',
    Company: '',
    Country: addressData?.shipToAddress?.country || 'US',
    CountryDesc: 'US',
    DayPhone: customerData?.customerPhone || '',
    FirstName: firstName || '',
    IsAddressVerified: 'N',
    IsCommercialAddress: 'Y',
    LastName: lastName || '',
    PersonInfoKey: addressData?.shipToAddress?.personInfoKey || '',
    State: addressData?.shipToAddress?.state || 'MO',
    ZipCode: addressData?.shipToAddress?.zipCode || '65355',
    isHistory: 'N',
  };
};

// Build GetFulfillmentOptions payload with Pick, Ship, Delivery options
const buildFulfillmentPayload = (
  orderHeaderKey: string,
  productId: string,
  quantity: string,
  unitLabel: string,
  addressData: any,
  customerData: any
) => {
  const shipAddr = buildShipToAddressForFulfillment(addressData, customerData);
  return {
    AggregateSupplyOfNonRequestedTag: 'N',
    DemandType: 'OPEN_ORDER',
    IgnoreOrdering: '',
    IgnoreUnpromised: 'N',
    IsSubstitutionAllowed: 'Y',
    OrganizationCode: 'TV',
    SourcingClassification: 'TE',
    EvaluateOrder: { OrderHeaderKey: orderHeaderKey },
    PromiseLines: {
      PromiseLine: [
        {
          ItemID: productId,
          LineId: '1',
          ProductClass: 'A',
          ReqEndDate: '',
          ReqStartDate: '',
          RequiredQty: quantity,
          ShipNode: '',
          UnitOfMeasure: unitLabel,
        },
      ],
    },
    EvaluateOptions: {
      EvaluateOption: [
        { DeliveryMethod: 'DEL', OptionNo: '1', ShipToAddress: shipAddr },
        { DeliveryMethod: 'SHP', OptionNo: '2', ShipToAddress: shipAddr },
        { DeliveryMethod: 'PICK', OptionNo: '3', Node: '' },
      ],
    },
  };
};

export interface ProductSearchCardProps {
  /** Compact meta shown on the card */
  productId: string;
  productName: string;
  size: string;
  colour: string;
  currentPriceRange: {
    from: string;
    to: string;
  };
  originalPriceRange?: {
    from: string;
    to: string;
  };
  saveAmount?: string;
  savePercentage?: string;
  unitLabel?: string;
  /** Full detail used inside the popover */
  detail: OrderProductDetailProps;
  className?: string;
}

const ProductSearchCard: React.FC<ProductSearchCardProps> = ({
  productId,
  productName,
  size,
  colour,
  currentPriceRange,
  originalPriceRange,
  saveAmount,
  savePercentage,
  unitLabel = 'Yard',
  detail,
  className,
}) => {
  const { activeTabId, updateTabContent, getTabData } = useTabsStore();
  const { currentOrderId, getCustomerSelect, addCartItemToOrder } =
    useOrderDataStore();
  const orderNo = currentOrderId ?? '';
  const orderHeaderKey = getTabData(activeTabId ?? '')?.OrderHeaderKey ?? '';
  const customerSelect = currentOrderId
    ? getCustomerSelect(currentOrderId)
    : undefined;
  const customerData = customerSelect?.customer as
    | {
        customerId?: string;
        customerName?: string;
        customerPhone?: string;
      }
    | undefined;
  const addressData = customerSelect?.address as
    | {
        shipToAddress?: {
          addressLine1?: string;
          addressLine2?: string;
          city?: string;
          state?: string;
          zipCode?: string;
          country?: string;
          personInfoKey?: string;
        };
      }
    | undefined;
  // State to store user-entered quantity
  const [userQuantity, setUserQuantity] = useState<string>('2');
  const [quantityError, setQuantityError] = useState<string | null>(null);

  // Fulfillment options from GetFulfillmentOptions (tab out) – Pick, Ship, Delivery
  const [fulfillmentOptions, setFulfillmentOptions] = useState<
    FulfillmentOption[] | null
  >(null);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number>(0);
  const pendingAddToCartRef = useRef(false);

  // State to store intermediate API data for reserve/add
  const [currentProductData, setCurrentProductData] = useState<{
    itemId: string;
    quantity: string;
    deliveryMethod: string;
    tagNumber?: string;
    shipNode?: string;
    batchNo?: string;
  } | null>(null);

  const addToCartAndNavigate = useCallback(
    (
      qty: string,
      deliveryMethod: string,
      tn: string | undefined,
      sn: string | undefined,
      bn: string | undefined
    ) => {
      if (orderNo) {
        addCartItemToOrder(orderNo, {
          lineId: Date.now().toString(),
          itemId: productId,
          itemName: productName,
          sku: detail.sku || productId,
          description: detail.description,
          quantity: qty,
          unitOfMeasure: unitLabel,
          listPrice: currentPriceRange.from,
          currentPrice: currentPriceRange.to,
          lineTotal: (
            parseFloat(currentPriceRange.to) * parseFloat(qty)
          ).toFixed(2),
          deliveryMethod: deliveryMethod || 'SHP',
          shipNode: sn || 'TE',
          tagNumber: tn || '',
          batchNo: bn || '',
          reservationId: `${orderHeaderKey}_${Date.now()}`,
          imageUrl: detail.mainImage,
          color: colour,
          size: size,
        });
      }
      // Navigate to cart-in-products tab
      const tabId = activeTabId;
      const content = getTabContent(CART_TAB_KEY);
      if (tabId && content) {
        updateTabContent(tabId, content);
      }
    },
    [
      orderNo,
      productId,
      productName,
      detail,
      unitLabel,
      currentPriceRange,
      orderHeaderKey,
      colour,
      size,
      activeTabId,
      addCartItemToOrder,
      updateTabContent,
    ]
  );

  // API Hooks – GetFulfillmentOptions on tab out; Reserve + Modify on Add to Cart
  const { mutate: getFulfillmentOptions, isSubmitting: isGettingFulfillment } =
    useGetFulfillmentOptionsWrapperService({
      onSuccess: (
        fulfillmentResponse: GetFulfillmentOptionsWrapperServiceResponse,
        variables: { PromiseLines?: { PromiseLine?: Array<{ RequiredQty?: string }> } }
      ) => {
        const promiseLine = fulfillmentResponse.PromiseLines?.PromiseLine?.[0];
        const options = promiseLine?.Options?.Option ?? [];

        const parsed: FulfillmentOption[] = options.map((opt: any) => {
          const assignment = opt?.Assignments?.Assignment?.[0];
          const supply = assignment?.Supplies?.Supply;
          return {
            deliveryMethod: opt.DeliveryMethod ?? '',
            optionNo: opt.OptionNo ?? '',
            tagNumber: supply?.TagNumber,
            shipNode: supply?.ShipNode,
            batchNo: supply?.Tag?.BatchNo,
            isUnavailable: opt.IsUnavailable,
          };
        });

        setFulfillmentOptions(parsed);
        // Default to first available option
        const firstAvailable = parsed.findIndex(
          o => o.tagNumber && o.shipNode && o.isUnavailable !== 'Y'
        );
        const defaultIdx = firstAvailable >= 0 ? firstAvailable : 0;
        setSelectedOptionIndex(defaultIdx);
        const selected = parsed[defaultIdx] ?? parsed[0];
        const shouldProceed =
          pendingAddToCartRef.current && selected && parsed.length > 0;
        const qty =
          variables?.PromiseLines?.PromiseLine?.[0]?.RequiredQty ?? userQuantity;

        if (shouldProceed) {
          pendingAddToCartRef.current = false;
          setCurrentProductData({
            itemId: productId,
            quantity: qty,
            deliveryMethod: selected.deliveryMethod,
            tagNumber: selected.tagNumber,
            shipNode: selected.shipNode,
            batchNo: selected.batchNo,
          });
          if (selected.tagNumber && selected.shipNode) {
            reserveInventory({
              AggregateSupplyOfNonRequestedTag: 'N',
              CheckInventory: 'Y',
              DisplayLocalizedFieldInLocale: 'en_US_EST',
              IgnoreOrdering: 'Y',
              IsIntendToUpdate: 'N',
              OrganizationCode: 'TV',
              ReservationParameters: {
                AllowPartialReservation: 'N',
                ReservationID: `${orderHeaderKey}_${Date.now()}`,
              },
              ShipToAddress: {
                State: addressData?.shipToAddress?.state || 'MO',
              },
              PromiseLines: {
                PromiseLine: [
                  {
                    ItemID: productId,
                    LineId: '1',
                    ProductClass: 'A',
                    ReqEndDate: '',
                    ReqStartDate: '',
                    RequiredQty: qty,
                    ShipNode: selected.shipNode,
                    UnitOfMeasure: unitLabel,
                    Tag: {
                      BatchNo: selected.tagNumber,
                      LotAttribute1: 'N',
                      LotNumber: '',
                      RevisionNo: 'Y',
                      TagNumber: selected.tagNumber,
                    },
                  },
                ],
              },
            });
          } else {
            addToCartAndNavigate(
              qty,
              selected.deliveryMethod,
              selected.tagNumber,
              selected.shipNode,
              selected.batchNo
            );
          }
        }
      },
      onError: (error: Error) => {
        console.error('❌ [SEARCH CARD] GetFulfillmentOptions FAILED:', error);
        pendingAddToCartRef.current = false;
      },
    });

  const { mutate: reserveInventory, isSubmitting: isReserving } =
    useReserveAvailableInventoryEx({
      onSuccess: (_reserveResponse: ReserveAvailableInventoryExResponse) => {
        console.log('✅ [SEARCH CARD] STEP 4.3 SUCCESS: Inventory reserved');

        addLineItem({
          OrderHeaderKey: orderHeaderKey || '',
          EnterpriseCode: 'TV',
          DocumentType: '0001',
          OrderLines: {
            OrderLine: [
              {
                OrderedQty: currentProductData?.quantity || userQuantity,
                DeliveryMethod: currentProductData?.deliveryMethod || 'SHP',
                ShipNode: currentProductData?.shipNode || 'TE',
                Item: {
                  ItemID: productId,
                  UnitOfMeasure: unitLabel,
                },
                LinePriceInfo: {
                  ListPrice: currentPriceRange.from,
                },
                OrderLineReservations: {
                  OrderLineReservation: [
                    {
                      ReservationID: '',
                      TagNumber: currentProductData?.tagNumber || '',
                      Quantity: currentProductData?.quantity || userQuantity,
                    },
                  ],
                },
              },
            ],
          },
        });
      },
      onError: (error: Error) => {
        console.error('❌ [SEARCH CARD] STEP 4.3 FAILED:', error);
      },
    });

  const { mutate: addLineItem, isSubmitting: isAddingLineItem } =
    useModifyFulfillmentOptions({
      onSuccess: (_response: ModifyFulfillmentOptionsResponse) => {
        console.log('✅ [SEARCH CARD] STEP 4.4 SUCCESS: Line item added');
        setQuantityError(null);

        // Add item to cart store
        if (currentProductData && orderNo) {
          addCartItemToOrder(orderNo, {
            lineId: Date.now().toString(),
            itemId: productId,
            itemName: productName,
            sku: detail.sku || productId,
            description: detail.description,
            quantity: currentProductData.quantity,
            unitOfMeasure: unitLabel,
            listPrice: currentPriceRange.from,
            currentPrice: currentPriceRange.to,
            lineTotal: (
              parseFloat(currentPriceRange.to) *
              parseFloat(currentProductData.quantity)
            ).toFixed(2),
            deliveryMethod: currentProductData?.deliveryMethod || 'SHP',
            shipNode: currentProductData.shipNode || 'TE',
            tagNumber: currentProductData.tagNumber,
            batchNo: currentProductData.batchNo,
            reservationId: `${orderHeaderKey}_${Date.now()}`,
            imageUrl: detail.mainImage,
            color: colour,
            size: size,
          });
          console.log('🛒 [SEARCH CARD] Item added to cart store');
        }

        // Navigate to cart-in-products tab only after GRBFFModifyFulfillmentOptions completes
        const tabId = activeTabId;
        const content = getTabContent(CART_TAB_KEY);
        if (tabId && content) {
          updateTabContent(tabId, content);
        }
      },
      onError: (error: Error) => {
        console.error('❌ [SEARCH CARD] STEP 4.4 FAILED:', error);
        setQuantityError(null);
      },
    });

  const isAddingToCart =
    isGettingFulfillment || isReserving || isAddingLineItem;

  const handleQtyBlur = (quantity: string) => {
    if (!orderHeaderKey || !orderNo) return;
    const num = parseFloat(quantity);
    if (Number.isNaN(num) || num < MIN_VALID_QUANTITY) return;
    const validQuantity = num >= 0 ? num.toFixed(2) : quantity;
    setUserQuantity(validQuantity);
    getFulfillmentOptions(
      buildFulfillmentPayload(
        orderHeaderKey,
        productId,
        validQuantity,
        unitLabel,
        addressData,
        customerData
      )
    );
  };

  // TODO: Re-enable when fulfillment API works – used when fulfillmentOptions exist
  /* eslint-disable-next-line @typescript-eslint/no-unused-vars */
  const doReserveAndAdd = (
    qty: string,
    opt: FulfillmentOption
  ) => {
    setCurrentProductData({
      itemId: productId,
      quantity: qty,
      deliveryMethod: opt.deliveryMethod,
      tagNumber: opt.tagNumber,
      shipNode: opt.shipNode,
      batchNo: opt.batchNo,
    });
    if (opt.tagNumber && opt.shipNode) {
      reserveInventory({
        AggregateSupplyOfNonRequestedTag: 'N',
        CheckInventory: 'Y',
        DisplayLocalizedFieldInLocale: 'en_US_EST',
        IgnoreOrdering: 'Y',
        IsIntendToUpdate: 'N',
        OrganizationCode: 'TV',
        ReservationParameters: {
          AllowPartialReservation: 'N',
          ReservationID: `${orderHeaderKey}_${Date.now()}`,
        },
        ShipToAddress: {
          State: addressData?.shipToAddress?.state || 'MO',
        },
        PromiseLines: {
          PromiseLine: [
            {
              ItemID: productId,
              LineId: '1',
              ProductClass: 'A',
              ReqEndDate: '',
              ReqStartDate: '',
              RequiredQty: qty,
              ShipNode: opt.shipNode,
              UnitOfMeasure: unitLabel,
              Tag: {
                BatchNo: opt.tagNumber,
                LotAttribute1: 'N',
                LotNumber: '',
                RevisionNo: 'Y',
                TagNumber: opt.tagNumber,
              },
            },
          ],
        },
      });
    } else {
      setQuantityError(null);
      addToCartAndNavigate(
        qty,
        opt.deliveryMethod,
        opt.tagNumber,
        opt.shipNode,
        opt.batchNo
      );
    }
  };

  const handleAddToCart = (quantity: string) => {
    setQuantityError(null);

    const trimmed = quantity.trim();
    if (!trimmed) {
      setQuantityError('Please enter a quantity.');
      return;
    }
    const num = parseFloat(trimmed);
    if (Number.isNaN(num)) {
      setQuantityError('Please enter a valid number.');
      return;
    }
    if (num < MIN_VALID_QUANTITY) {
      setQuantityError(`Quantity must be at least ${MIN_VALID_QUANTITY}.`);
      return;
    }

    if (!orderHeaderKey || !orderNo) {
      setQuantityError('No order found. Please start an order first.');
      return;
    }

    const validQuantity = num >= 0 ? num.toFixed(2) : trimmed;
    setUserQuantity(validQuantity);

    // TODO: Re-enable when fulfillment API works – GetFulfillmentOptions → Reserve → ModifyFulfillmentOptions
    // For now, skip and add to cart + navigate directly
    addToCartAndNavigate(validQuantity, 'SHP', undefined, undefined, undefined);
  };

  return (
    <div
      className={cn(
        'w-full rounded-[6px] bg-white  border border-border px-4 py-4 = gap-4',
        className
      )}
    >
      {/* Thumbnail + meta */}
      <div className="flex justify-between">
        <div className="flex gap-4">
          <ProductImage
            src={detail?.mainImage}
            alt={productName}
            containerClassName="shrink-0 w-[70px] h-[70px] rounded-[12px] overflow-hidden bg-background-muted border border-border flex items-center justify-center"
          />

          {/* Middle content */}
          <div className="flex-1 flex flex-col justify-between gap-2">
            <div className="text-[12px] text-[#4B5563] space-y-0.5">
              <p>
                <span className=" text-muted-text ">Product ID :</span>{' '}
                <span className="text-muted-text">{productId}</span>
              </p>
              <p>
                <span className="font-medium  text-muted-text">Product :</span>{' '}
                <span className="text-muted-text">{productName}</span>
              </p>
              <p>
                <span className="font-medium  text-muted-text">Size :</span>{' '}
                <span className="text-muted-text">{size}</span>
              </p>
              <p>
                <span className="font-medium  text-muted-text">Colour :</span>{' '}
                <span className="text-muted-text">{colour}</span>
              </p>
            </div>
          </div>
        </div>
        <ArrowOutwardIcon width={14} height={14} color="#4B5563" />
      </div>

      {/* Right actions */}
      <div className="flex justify-between items-end gap-2 mt-3">
        <div className="mt-2">
          <p className="text-[12px] font-semibold text-[#111827]">
            {formatCurrency(Number(currentPriceRange.from))} –{' '}
            {formatCurrency(Number(currentPriceRange.to))}{' '}
            <span className="text-[13px]">/{unitLabel}</span>
          </p>
          {saveAmount && savePercentage && (
            <p className="text-[12px] text-[#16A34A] font-semibold mt-1">
              Save up to {formatCurrency(Number(saveAmount))} ({savePercentage}
              %)
            </p>
          )}
          {originalPriceRange && (
            <p className="text-[12px] text-[#DC2626] line-through mt-0.5">
              {formatCurrency(Number(originalPriceRange.from))} –{' '}
              {formatCurrency(Number(originalPriceRange.to))}
            </p>
          )}
        </div>
        <div
          className="flex flex-col items-end gap-1"
          onClick={e => {
            e.stopPropagation();
            e.preventDefault();
          }}
          onPointerDown={e => e.stopPropagation()}
        >
          {fulfillmentOptions && fulfillmentOptions.length > 0 && (
            <div className="flex gap-2 mb-1 flex-wrap justify-end">
              {fulfillmentOptions.map((opt, idx) => {
                const label =
                  DELIVERY_METHOD_LABELS[opt.deliveryMethod] ?? opt.deliveryMethod;
                const isSelected = selectedOptionIndex === idx;
                const isDisabled = opt.isUnavailable === 'Y';
                return (
                  <button
                    key={opt.optionNo}
                    type="button"
                    onClick={() => !isDisabled && setSelectedOptionIndex(idx)}
                    disabled={isDisabled}
                    className={cn(
                      'text-[11px] px-2 py-1 rounded border transition-colors',
                      isSelected
                        ? 'border-tertiary bg-tertiary/10 text-tertiary font-medium'
                        : isDisabled
                          ? 'border-border text-muted-text cursor-not-allowed'
                          : 'border-border hover:border-tertiary/50'
                    )}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          )}
          <QuantityAndActions
            unitLabel={unitLabel}
            onAddToCart={handleAddToCart}
            isLoading={isAddingToCart}
            onValidationError={msg => setQuantityError(msg)}
          />
          {quantityError && (
            <span className="text-[11px] text-red-600 text-right">
              {quantityError}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductSearchCard;

// Wrapper for SearchCommand
export type ProductSearchItem = {
  id: string;
  productId: string;
  productName: string;
  size: string;
  colour: string;
  currentPriceRange: {
    from: string;
    to: string;
  };
  originalPriceRange?: {
    from: string;
    to: string;
  };
  saveAmount?: string;
  savePercentage?: string;
  unitLabel?: string;
  detail: OrderProductDetailProps;
};

export const ProductSearchCommandCard: React.FC<{
  item: ProductSearchItem;
  onClick?: (item: ProductSearchItem) => void;
  searchQuery?: string;
}> = ({ item }) => {
  return (
    <ProductSearchCard
      productId={item.productId}
      productName={item.productName}
      size={item.size}
      colour={item.colour}
      currentPriceRange={item.currentPriceRange}
      originalPriceRange={item.originalPriceRange}
      saveAmount={item.saveAmount}
      savePercentage={item.savePercentage}
      unitLabel={item.unitLabel}
      detail={item.detail}
    />
  );
};
