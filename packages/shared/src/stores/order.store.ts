import { create } from 'zustand';

export interface OrderCustomerData {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerId: string;
  organizationCode: string;
  organizationName: string;
  customerTags?: Array<{
    label: string;
    variant: 'trivant' | 'active' | 'inactive';
  }>;
  // Contact Details
  contactDetails: Array<{
    label: string;
    value: string;
  }>;
  // Customer Notes
  customerNotes: Array<{
    label: string;
    value: string;
    onClick?: () => void;
  }>;
}

export interface OrderAddressData {
  billToAddress: {
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    personInfoKey: string;
  };
  shipToAddress: {
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    personInfoKey: string;
  };
  soldToAddress: {
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    personInfoKey: string;
  };
}

export interface CurrentOrderData {
  orderHeaderKey: string;
  orderNo: string;
  orderDate: Date;
  orderStatus: 'draft' | 'confirmed' | 'pending' | 'shipped' | 'delivered';
  poNumber: string;
  paymentTerms: string;
  fulfillmentMethod: 'shipping' | 'pickup' | 'dropship';
  documentType: string;
  enterpriseCode: string;
}

export interface CartLineItem {
  lineId: string;
  itemId: string;
  itemName: string;
  sku: string;
  description?: string;
  quantity: string;
  unitOfMeasure: string;
  listPrice: string;
  currentPrice: string;
  lineTotal: string;
  deliveryMethod: string;
  shipNode: string;
  tagNumber?: string;
  batchNo?: string;
  reservationId?: string;
  imageUrl?: string;
  color?: string;
  size?: string;
  /** From API when line is created; used for allocation (GetOrderLineDetails, AddReservations) */
  orderLineKey?: string;
}

/** Line context when user opens Allocation for a cart line */
export interface AllocationLineContext {
  orderLineKey: string;
  lineId: string;
  itemId: string;
  quantity: string;
  shipNode: string;
  unitOfMeasure: string;
  orderedQty: string;
}

interface OrderStoreState {
  // Current order data
  currentOrder: CurrentOrderData | null;
  customerData: OrderCustomerData | null;
  addressData: OrderAddressData | null;
  cartItems: CartLineItem[];
  allocationLine: AllocationLineContext | null;
  allocatedLineIds: string[];
  chargesDoneLineIds: string[];
  discountsDoneLineIds: string[];

  // Actions
  setCurrentOrder: (order: CurrentOrderData) => void;
  setCustomerData: (customer: OrderCustomerData) => void;
  setAddressData: (address: OrderAddressData) => void;
  addCartItem: (item: CartLineItem) => void;
  removeCartItem: (lineId: string) => void;
  updateCartItemQuantity: (lineId: string, quantity: string) => void;
  clearCart: () => void;
  clearOrder: () => void;
  setAllocationLine: (line: AllocationLineContext | null) => void;
  markLineAllocated: (lineId: string) => void;
  markLineChargesDone: (lineId: string) => void;
  markLineDiscountsDone: (lineId: string) => void;

  // Update specific fields
  updateOrderStatus: (status: CurrentOrderData['orderStatus']) => void;
  updateFulfillmentMethod: (method: CurrentOrderData['fulfillmentMethod']) => void;
  updatePONumber: (poNumber: string) => void;
}

export const useOrderStore = create<OrderStoreState>((set) => ({
  currentOrder: null,
  customerData: null,
  addressData: null,
  cartItems: [],
  allocationLine: null,
  allocatedLineIds: [],
  chargesDoneLineIds: [],
  discountsDoneLineIds: [],

  setCurrentOrder: (order) => set({ currentOrder: order }),
  setCustomerData: (customer) => set({ customerData: customer }),
  setAddressData: (address) => set({ addressData: address }),
  setAllocationLine: (line) => set({ allocationLine: line }),
  markLineAllocated: (lineId) =>
    set((state) => ({
      allocatedLineIds: state.allocatedLineIds.includes(lineId)
        ? state.allocatedLineIds
        : [...state.allocatedLineIds, lineId],
    })),
  markLineChargesDone: (lineId) =>
    set((state) => ({
      chargesDoneLineIds: state.chargesDoneLineIds.includes(lineId)
        ? state.chargesDoneLineIds
        : [...state.chargesDoneLineIds, lineId],
    })),
  markLineDiscountsDone: (lineId) =>
    set((state) => ({
      discountsDoneLineIds: state.discountsDoneLineIds.includes(lineId)
        ? state.discountsDoneLineIds
        : [...state.discountsDoneLineIds, lineId],
    })),

  addCartItem: (item) => set((state) => ({
    cartItems: [...state.cartItems, item],
  })),
  
  removeCartItem: (lineId) =>
    set((state) => ({
      cartItems: state.cartItems.filter((item) => item.lineId !== lineId),
      allocatedLineIds: state.allocatedLineIds.filter((id) => id !== lineId),
      chargesDoneLineIds: state.chargesDoneLineIds.filter((id) => id !== lineId),
      discountsDoneLineIds: state.discountsDoneLineIds.filter((id) => id !== lineId),
    })),
  
  updateCartItemQuantity: (lineId, quantity) =>
    set((state) => ({
      cartItems: state.cartItems.map((item) => {
        if (item.lineId !== lineId) return item;
        const q = parseFloat(quantity) || 0;
        const price = parseFloat(item.currentPrice) || 0;
        const lineTotal = (q * price).toFixed(2);
        return { ...item, quantity, lineTotal };
      }),
    })),
  
  clearCart: () => set({ cartItems: [] }),
  
  clearOrder: () => set({ 
    currentOrder: null, 
    customerData: null, 
    addressData: null,
    cartItems: [],
    allocationLine: null,
    allocatedLineIds: [],
    chargesDoneLineIds: [],
    discountsDoneLineIds: [],
  }),

  updateOrderStatus: (status) =>
    set((state) => ({
      currentOrder: state.currentOrder
        ? { ...state.currentOrder, orderStatus: status }
        : null,
    })),

  updateFulfillmentMethod: (method) =>
    set((state) => ({
      currentOrder: state.currentOrder
        ? { ...state.currentOrder, fulfillmentMethod: method }
        : null,
    })),

  updatePONumber: (poNumber) =>
    set((state) => ({
      currentOrder: state.currentOrder
        ? { ...state.currentOrder, poNumber }
        : null,
    })),
}));
