import OrderHeader from '../order-header';
import DeliverToDetails from '@/components/dashboard/customer-select/deliver-to-details';
import FulfillMethod, {
  defaultFulfillmentMethodData,
} from '@/components/dashboard/customer-select/fullfill-method';
import { useOrderStore } from '@glen-raven/shared';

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
 * cart-in-products, allocation). Reads order, customer, and address from the order
 * store once and renders OrderHeader + optional Deliver To / Fulfill Method row.
 */
const OrderPageHeader = ({
  showDeliverToRow = true,
  className,
  deliverToRowClassName,
}: OrderPageHeaderProps) => {
  const { currentOrder, customerData, addressData, addCustomerNote } =
    useOrderStore();

  const baseNotes = customerData?.customerNotes ?? [];
  const customerNotesWithAddMore = [
    ...baseNotes,
    { label: '+ Add More', value: '', onClick: () => {} },
  ];

  const orderHeaderData = {
    customerName: customerData?.customerName ?? 'Guest Customer',
    customerTags: customerData?.customerTags ?? [
      { label: 'Active', variant: 'active' as const },
    ],
    paymentTerms: currentOrder?.paymentTerms ?? 'Net 30',
    orderNumber: currentOrder?.orderNo ?? 'Draft',
    poNumber: currentOrder?.poNumber ?? 'N/A',
    orderStatus: currentOrder?.orderStatus ?? 'draft',
    orderDate: currentOrder?.orderDate ?? new Date(),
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
    addCustomerNote({ label, value: dateStr });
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
          customerTags={orderHeaderData.customerTags}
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
          <FulfillMethod data={defaultFulfillmentMethodData} />
        </div>
      )}
    </>
  );
};

export default OrderPageHeader;
