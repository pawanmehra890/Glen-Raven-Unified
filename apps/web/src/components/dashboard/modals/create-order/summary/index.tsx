import Modal from '@/components/dashboard/Modal';
import DataTableList from '@/components/dashboard/table/data-table-list';
import { useEffect, useMemo, useState } from 'react';
import PaymentModal from '@/components/dashboard/modals/payment';
import { useOrderList } from '@glen-raven/shared/hooks/orders';
import { mockOrderHeaderKey } from '@glen-raven/shared/mocks';

interface SummaryModalProps {
  open: boolean;
  onClose: () => void;
  /** When provided, fetches order from GRBFFGetOrderList; otherwise mock key is used */
  orderHeaderKey?: string;
}

interface LineItem {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  netPrice: number;
}

interface HeaderLevelCharge {
  id: string;
  shippingCost: number;
  handlingFees: number;
  orderLevelDiscount: number;
  additionalFees: number;
}

interface OrderTotal {
  id: string;
  subTotal: number;
  totalAdjustment: number;
  taxes: number;
  grandTotal: number;
}

const SummaryModal = ({ open, onClose }: SummaryModalProps) => {
  // Sample data - replace with actual data from props or state
  const [lineItems] = useState<LineItem[]>([
    {
      id: '1',
      productId: 'PROD-001',
      productName: 'Sunbrella® Transcend Upholstery',
      quantity: 10,
      netPrice: 1250.0,
    },
  ]);

  const [headerCharges] = useState<HeaderLevelCharge[]>([
    {
      id: '1',
      shippingCost: 50.0,
      handlingFees: 25.0,
      orderLevelDiscount: -100.0,
      additionalFees: 15.0,
    },
  ]);

  const [orderTotal] = useState<OrderTotal[]>([
    {
      id: '1',
      subTotal: 1250.0,
      totalAdjustment: -10.0,
      taxes: 125.0,
      grandTotal: 1365.0,
    },
  ]);

  const handleClose = () => {
    onClose();
  };

  const handleNext = () => {
    setOpenPaymentModal(true);
  };

  const handlePaymentClose = () => {
    setOpenPaymentModal(false);
    onClose();
  };

  return (
    <>
      <Modal
        open={open}
        onClose={handleClose}
        onCancel={handleClose}
        title={'Summary'}
        showFooter
        confirmText="Next"
        cancelText="Cancel"
        onConfirm={handleNext}
      >
        <div className="space-y-6">
          {isSubmitting && (
            <p className="text-sm text-muted-foreground">Loading order...</p>
          )}
          {/* line level summary */}
          <DataTableList<LineItem>
            title="Line Level Summary"
            data={lineItems}
            columns={[
              {
                header: '#',
                key: 'id',
                render: (_, index) => index + 1,
              },
              {
                header: 'Product ID',
                key: 'productId',
              },
              {
                header: 'Product Name',
                key: 'productName',
              },
              {
                header: 'Quantity',
                key: 'quantity',
              },
              {
                header: 'Net Price',
                key: 'netPrice',
                render: item => `$${item.netPrice.toFixed(2)}`,
              },
            ]}
            emptyMessage="No line items added yet."
            showRemoveButton={false}
          />

          {/* header level charges summary */}
          <DataTableList<HeaderLevelCharge>
            title="Header Level Charges Summary"
            data={headerCharges}
            columns={[
              {
                header: 'Shipping Cost',
                key: 'shippingCost',
                render: item => `$${item.shippingCost.toFixed(2)}`,
              },
              {
                header: 'Handling Fees',
                key: 'handlingFees',
                render: item => `$${item.handlingFees.toFixed(2)}`,
              },
              {
                header: 'Order Level Discount',
                key: 'orderLevelDiscount',
                render: item => `$${item.orderLevelDiscount.toFixed(2)}`,
              },
              {
                header: 'Additional Fees',
                key: 'additionalFees',
                render: item => `$${item.additionalFees.toFixed(2)}`,
              },
            ]}
            emptyMessage="No header level charges added yet."
            showRemoveButton={false}
          />

          {/* Order Total */}
          <DataTableList<OrderTotal>
            title="Order Total"
            data={orderTotal}
            columns={[
              {
                header: 'Sub Total',
                key: 'subTotal',
                render: item => `$${item.subTotal.toFixed(2)}`,
              },
              {
                header: 'Total Adjustment',
                key: 'totalAdjustment',
                render: item => `$${item.totalAdjustment.toFixed(2)}`,
              },
              {
                header: 'Taxes',
                key: 'taxes',
                render: item => `$${item.taxes.toFixed(2)}`,
              },
              {
                header: 'Grand Total',
                key: 'grandTotal',
                render: item => `$${item.grandTotal.toFixed(2)}`,
              },
            ]}
            emptyMessage="No order total available."
            showRemoveButton={false}
          />
        </div>
      </Modal>

      <PaymentModal open={openPaymentModal} onClose={handlePaymentClose} />
    </>
  );
};

export default SummaryModal;
