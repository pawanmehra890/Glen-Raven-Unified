import OrderHeader from '../order-header';
import DeliverToDetails from '@/components/dashboard/customer-select/deliver-to-details';
import FulfillMethod, {
  defaultFulfillmentMethodData,
} from '@/components/dashboard/customer-select/fullfill-method';
import { useOrderDataStore } from '@glen-raven/shared/stores/order';

export type OrderPageHeaderProps = {
  /** When false, only the order header is shown (e.g. allocation page). Default true. */
  showDeliverToRow?: boolean;
  /** Optional class for the header wrapper */
  className?: string;
  /** Optional class for the deliver-to row */
  deliverToRowClassName?: string;
};

/**
 * Shared header for business order pages (product-search-cart, product-cart-details,
 * cart-in-products, allocation). Reads order, customer, and address from the new
 * order store (order.ts) and renders OrderHeader + optional Deliver To / Fulfill Method row.
 */
const OrderPageHeader = ({
  showDeliverToRow = true,
  className,
  deliverToRowClassName,
}: OrderPageHeaderProps) => {
  const {
    currentOrderId,
    getCustomerSelect,
    getDraftOrderResponseForOrder,
    getCustomerNotesForOrder,
    addCustomerNoteForOrder,
    getFulfillmentMethodForOrder,
    setFulfillmentMethodForOrder,
  } = useOrderDataStore();

  const customerSelect = currentOrderId
    ? getCustomerSelect(currentOrderId)
    : undefined;
  const customerData = customerSelect?.customer as
    | {
        customerName?: string;
        customerTags?: Array<{ label: string; variant: string }>;
        contactDetails?: Array<{ label: string; value: string }>;
        customerNotes?: Array<{ label: string; value: string }>;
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
        };
      }
    | undefined;
  const orderNo = customerSelect?.orderNo as string | undefined;
  const draftResponse = currentOrderId
    ? getDraftOrderResponseForOrder(currentOrderId)
    : undefined;
  const orderDateStr =
    (customerSelect?.orderDate as string | undefined) ??
    (draftResponse?.OrderDate as string | undefined);
  const parsedOrderDate = orderDateStr ? new Date(orderDateStr) : null;
  const orderDate =
    parsedOrderDate && !Number.isNaN(parsedOrderDate.getTime())
      ? parsedOrderDate
      : new Date();

  const notesFromCustomerSelect = customerData?.customerNotes ?? [];
  const notesFromHeader = currentOrderId
    ? getCustomerNotesForOrder(currentOrderId)
    : [];
  const baseNotes = [...notesFromCustomerSelect, ...notesFromHeader];
  const customerNotesWithAddMore = [
    ...baseNotes,
    { label: '+ Add More', value: '', onClick: () => {} },
  ];

  const rawOrderNumber = orderNo ?? currentOrderId ?? 'Draft';
  const orderHeaderData = {
    customerName: customerData?.customerName ?? 'Guest Customer',
    customerTags: customerData?.customerTags ?? [
      { label: 'Active', variant: 'active' as const },
    ],
    paymentTerms: 'Net 30',
    orderNumber:
      typeof rawOrderNumber === 'string' && rawOrderNumber.startsWith('DRAFT-')
        ? rawOrderNumber.slice(6)
        : rawOrderNumber,
    poNumber: 'N/A',
    orderStatus: 'draft' as const,
    orderDate,
    contactDetails: customerData?.contactDetails ?? [],
    customerNotes: customerNotesWithAddMore,
    orderNotes: customerData?.contactDetails ?? [],
  };

  const handleAddCustomerNote = (label: string) => {
    const dateStr = new Date().toLocaleDateString('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: 'numeric',
    });
    if (currentOrderId) {
      addCustomerNoteForOrder(currentOrderId, { label, value: dateStr });
    }
  };

  const fullAddress = addressData?.shipToAddress
    ? [
        addressData.shipToAddress.addressLine1,
        addressData.shipToAddress.addressLine2,
        addressData.shipToAddress.city,
        addressData.shipToAddress.state,
        addressData.shipToAddress.country,
        addressData.shipToAddress.zipCode,
      ]
        .filter(Boolean)
        .join(', ')
    : '';

  const deliverToDetailsData = {
    label: 'Deliver To',
    options: fullAddress
      ? [
          {
            value: 'ship-to',
            title: 'Ship to address',
            description: fullAddress,
          },
        ]
      : [],
  };

  return (
    <>
      <div className={className}>
        <OrderHeader
          customerName={orderHeaderData.customerName}
          customerTags={orderHeaderData.customerTags as any}
          poNumber={orderHeaderData.poNumber}
          paymentTerms={orderHeaderData.paymentTerms}
          contactDetails={orderHeaderData.contactDetails as any}
          customerNotes={orderHeaderData.customerNotes as any}
          onAddCustomerNote={handleAddCustomerNote}
          orderNumber={orderHeaderData.orderNumber}
          orderStatus={orderHeaderData.orderStatus as any}
          orderDate={orderHeaderData.orderDate}
          orderNotes={orderHeaderData.orderNotes as any}
        />
      </div>
      {showDeliverToRow && (
        <div
          className={
            deliverToRowClassName ??
            'py-[9px] px-[24px] flex items-center justify-between border-b border-border bg-[#FFFFFF]'
          }
        >
          <DeliverToDetails
            data={deliverToDetailsData}
            defaultValue={fullAddress ? 'ship-to' : undefined}
          />
          <FulfillMethod
            data={defaultFulfillmentMethodData}
            value={
              currentOrderId
                ? (getFulfillmentMethodForOrder(currentOrderId) as
                    | 'shipping'
                    | 'pickup'
                    | 'dropship')
                : undefined
            }
            defaultValue="shipping"
            onChange={v =>
              currentOrderId && setFulfillmentMethodForOrder(currentOrderId, v)
            }
          />
        </div>
      )}
    </>
  );
};

export default OrderPageHeader;
