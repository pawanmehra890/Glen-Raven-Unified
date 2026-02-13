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

/** Cart and line-status state keyed by orderHeaderKey so each draft order has its own cart */
type OrderKey = string;

interface OrderStoreState {
  currentOrder: CurrentOrderData | null;
  customerData: OrderCustomerData | null;
  addressData: OrderAddressData | null;
  /** Cart items per order (key = orderHeaderKey) */
  cartByOrderKey: Record<OrderKey, CartLineItem[]>;
  allocationLine: AllocationLineContext | null;
  /** Line IDs with allocation done, per order */
  allocatedLineIdsByOrderKey: Record<OrderKey, string[]>;
  /** Line IDs with charges done, per order */
  chargesDoneLineIdsByOrderKey: Record<OrderKey, string[]>;
  /** Line IDs with discounts done, per order */
  discountsDoneLineIdsByOrderKey: Record<OrderKey, string[]>;
  /** Header-level task IDs done per order (e.g. 'special-services', 'charges', 'discounts', 'carrier-selection') */
  headerTasksDoneByOrderKey: Record<OrderKey, string[]>;

  // Actions
  setCurrentOrder: (order: CurrentOrderData) => void;
  setCustomerData: (customer: OrderCustomerData) => void;
  setAddressData: (address: OrderAddressData) => void;
  /** Append a note to customerData.customerNotes (used when user adds a note via header). */
  addCustomerNote: (note: { label: string; value: string }) => void;
  addCartItem: (item: CartLineItem) => void;
  removeCartItem: (lineId: string) => void;
  updateCartItemQuantity: (lineId: string, quantity: string) => void;
  clearCart: () => void;
  clearOrder: () => void;
  setAllocationLine: (line: AllocationLineContext | null) => void;
  markLineAllocated: (lineId: string, orderKey?: string) => void;
  markLineChargesDone: (lineId: string, orderKey?: string) => void;
  markLineDiscountsDone: (lineId: string, orderKey?: string) => void;
  /** Mark a header-level task as done (e.g. 'special-services', 'charges', 'discounts', 'carrier-selection') */
  markHeaderTaskDone: (taskId: string, orderKey?: string) => void;

  // Update specific fields
  updateOrderStatus: (status: CurrentOrderData['orderStatus']) => void;
  updateFulfillmentMethod: (
    method: CurrentOrderData['fulfillmentMethod']
  ) => void;
  updatePONumber: (poNumber: string) => void;
}

export const useOrderStore = create<OrderStoreState>(set => ({
  currentOrder: null,
  customerData: null,
  addressData: null,
  cartByOrderKey: {},
  allocationLine: null,
  allocatedLineIdsByOrderKey: {},
  chargesDoneLineIdsByOrderKey: {},
  discountsDoneLineIdsByOrderKey: {},
  headerTasksDoneByOrderKey: {},

  setCurrentOrder: order => set({ currentOrder: order }),
  setCustomerData: customer => set({ customerData: customer }),
  setAddressData: address => set({ addressData: address }),
  addCustomerNote: note =>
    set(state => {
      if (!state.customerData) return state;
      const notes = state.customerData.customerNotes ?? [];
      return {
        customerData: {
          ...state.customerData,
          customerNotes: [...notes, note],
        },
      };
    }),
  setAllocationLine: line => set({ allocationLine: line }),

  markLineAllocated: (lineId, orderKey) =>
    set(state => {
      const key = orderKey ?? state.currentOrder?.orderHeaderKey ?? '';
      if (!key) return state;
      const list = state.allocatedLineIdsByOrderKey[key] ?? [];
      const next = list.includes(lineId) ? list : [...list, lineId];
      return {
        allocatedLineIdsByOrderKey: {
          ...state.allocatedLineIdsByOrderKey,
          [key]: next,
        },
      };
    }),
  markLineChargesDone: (lineId, orderKey) =>
    set(state => {
      const key = orderKey ?? state.currentOrder?.orderHeaderKey ?? '';
      if (!key) return state;
      const list = state.chargesDoneLineIdsByOrderKey[key] ?? [];
      const next = list.includes(lineId) ? list : [...list, lineId];
      return {
        chargesDoneLineIdsByOrderKey: {
          ...state.chargesDoneLineIdsByOrderKey,
          [key]: next,
        },
      };
    }),
  markLineDiscountsDone: (lineId, orderKey) =>
    set(state => {
      const key = orderKey ?? state.currentOrder?.orderHeaderKey ?? '';
      if (!key) return state;
      const list = state.discountsDoneLineIdsByOrderKey[key] ?? [];
      const next = list.includes(lineId) ? list : [...list, lineId];
      return {
        discountsDoneLineIdsByOrderKey: {
          ...state.discountsDoneLineIdsByOrderKey,
          [key]: next,
        },
      };
    }),
  markHeaderTaskDone: (taskId, orderKey) =>
    set(state => {
      const key = orderKey ?? state.currentOrder?.orderHeaderKey ?? '';
      if (!key) return state;
      const list = state.headerTasksDoneByOrderKey[key] ?? [];
      const next = list.includes(taskId) ? list : [...list, taskId];
      return {
        headerTasksDoneByOrderKey: {
          ...state.headerTasksDoneByOrderKey,
          [key]: next,
        },
      };
    }),

  addCartItem: item =>
    set(state => {
      const key = state.currentOrder?.orderHeaderKey ?? '';
      if (!key) return state;
      const cart = state.cartByOrderKey[key] ?? [];
      return {
        cartByOrderKey: { ...state.cartByOrderKey, [key]: [...cart, item] },
      };
    }),

  removeCartItem: lineId =>
    set(state => {
      const key = state.currentOrder?.orderHeaderKey ?? '';
      if (!key) return state;
      const cart = (state.cartByOrderKey[key] ?? []).filter(
        item => item.lineId !== lineId
      );
      const allocated = (state.allocatedLineIdsByOrderKey[key] ?? []).filter(
        id => id !== lineId
      );
      const charges = (state.chargesDoneLineIdsByOrderKey[key] ?? []).filter(
        id => id !== lineId
      );
      const discounts = (
        state.discountsDoneLineIdsByOrderKey[key] ?? []
      ).filter(id => id !== lineId);
      return {
        cartByOrderKey: { ...state.cartByOrderKey, [key]: cart },
        allocatedLineIdsByOrderKey: {
          ...state.allocatedLineIdsByOrderKey,
          [key]: allocated,
        },
        chargesDoneLineIdsByOrderKey: {
          ...state.chargesDoneLineIdsByOrderKey,
          [key]: charges,
        },
        discountsDoneLineIdsByOrderKey: {
          ...state.discountsDoneLineIdsByOrderKey,
          [key]: discounts,
        },
      };
    }),

  updateCartItemQuantity: (lineId, quantity) =>
    set(state => {
      const key = state.currentOrder?.orderHeaderKey ?? '';
      if (!key) return state;
      const cart = state.cartByOrderKey[key] ?? [];
      const nextCart = cart.map(item => {
        if (item.lineId !== lineId) return item;
        const q = parseFloat(quantity) || 0;
        const price = parseFloat(item.currentPrice) || 0;
        return { ...item, quantity, lineTotal: (q * price).toFixed(2) };
      });
      return {
        cartByOrderKey: { ...state.cartByOrderKey, [key]: nextCart },
      };
    }),

  clearCart: () =>
    set(state => {
      const key = state.currentOrder?.orderHeaderKey ?? '';
      if (!key) return state;
      return {
        cartByOrderKey: { ...state.cartByOrderKey, [key]: [] },
        allocatedLineIdsByOrderKey: {
          ...state.allocatedLineIdsByOrderKey,
          [key]: [],
        },
        chargesDoneLineIdsByOrderKey: {
          ...state.chargesDoneLineIdsByOrderKey,
          [key]: [],
        },
        discountsDoneLineIdsByOrderKey: {
          ...state.discountsDoneLineIdsByOrderKey,
          [key]: [],
        },
      };
    }),

  clearOrder: () =>
    set({
      currentOrder: null,
      customerData: null,
      addressData: null,
      cartByOrderKey: {},
      allocationLine: null,
      allocatedLineIdsByOrderKey: {},
      chargesDoneLineIdsByOrderKey: {},
      discountsDoneLineIdsByOrderKey: {},
    }),

  updateOrderStatus: status =>
    set(state => ({
      currentOrder: state.currentOrder
        ? { ...state.currentOrder, orderStatus: status }
        : null,
    })),

  updateFulfillmentMethod: method =>
    set(state => ({
      currentOrder: state.currentOrder
        ? { ...state.currentOrder, fulfillmentMethod: method }
        : null,
    })),

  updatePONumber: poNumber =>
    set(state => ({
      currentOrder: state.currentOrder
        ? { ...state.currentOrder, poNumber }
        : null,
    })),
}));
