import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

/**
 * Order store shape (persisted):
 * orderdata: [
 *   {
 *     orderId: string,
 *     data: {
 *       customerSelect: {},
 *       customerNotes: [],
 *       cart: {
 *         cartItems: [],
 *         allocatedLineIds: [],
 *         chargesDoneLineIds: [],
 *         discountsDoneLineIds: [],
 *       },
 *       headerTasksDone: [],
 *     }
 *   }
 * ]
 * currentOrderId is not persisted (UI-only, for now).
 */

/** Customer note added from header (persisted in localStorage under order) */
export interface CustomerNoteItem {
  label: string;
  value: string;
}

/** Cart data for an order: items + line-level task state */
export interface CartData {
  cartItems: Record<string, unknown>[];
  allocatedLineIds: string[];
  chargesDoneLineIds: string[];
  discountsDoneLineIds: string[];
}

/** Per-order data (nested under each order entry) */
export interface OrderItemData {
  customerSelect: Record<string, unknown>;
  customerNotes: CustomerNoteItem[];
  cart: CartData;
  headerTasksDone: string[];
}

/** Single order entry: orderId + data */
export interface OrderEntry {
  orderId: string;
  data: OrderItemData;
}

/** @deprecated Use OrderEntry + OrderItemData */
export type OrderItem = OrderEntry;

const defaultCartData = (): CartData => ({
  cartItems: [],
  allocatedLineIds: [],
  chargesDoneLineIds: [],
  discountsDoneLineIds: [],
});

const defaultOrderData = (): OrderItemData => ({
  customerSelect: {},
  customerNotes: [],
  cart: defaultCartData(),
  headerTasksDone: [],
});

interface OrderState {
  orderdata: OrderEntry[];
  /** Currently active order id (UI only; not persisted for now) */
  currentOrderId: string | null;

  /** Create Order: add new order with this id. Call when user clicks Create Order. */
  addOrder: (orderId: string) => void;
  /** Customer/Contact select: store data for this order. Persisted. */
  setCustomerSelectForOrder: (
    orderId: string,
    data: Record<string, unknown>
  ) => void;
  /** Get customerSelect for an order */
  getCustomerSelect: (orderId: string) => Record<string, unknown> | undefined;
  /** Append a note (from header input) for this order. Stored in customerNotes key, persisted. */
  addCustomerNoteForOrder: (
    orderId: string,
    note: { label: string; value: string }
  ) => void;
  /** Get notes added via header for this order */
  getCustomerNotesForOrder: (orderId: string) => CustomerNoteItem[];
  /** Add to cart: set full cart items for this order. Persisted. */
  setCartForOrder: (orderId: string, items: Record<string, unknown>[]) => void;
  /** Add one item to cart for this order (appends to cartItems). Persisted. */
  addCartItemToOrder: (orderId: string, item: Record<string, unknown>) => void;
  /** Get cart items for an order */
  getCartForOrder: (orderId: string) => Record<string, unknown>[] | undefined;
  /** Remove one cart line from this order. Persisted. */
  removeCartItemFromOrder: (orderId: string, lineId: string) => void;
  /** Update quantity for one cart line. Persisted. */
  updateCartItemQuantityInOrder: (
    orderId: string,
    lineId: string,
    quantity: string
  ) => void;
  /** Mark line as allocated for this order. Persisted. */
  markLineAllocatedForOrder: (orderId: string, lineId: string) => void;
  /** Mark line charges done for this order. Persisted. */
  markLineChargesDoneForOrder: (orderId: string, lineId: string) => void;
  /** Mark line discounts done for this order. Persisted. */
  markLineDiscountsDoneForOrder: (orderId: string, lineId: string) => void;
  /** Mark header task done for this order. Persisted. */
  markHeaderTaskDoneForOrder: (orderId: string, taskId: string) => void;
  /** Get allocated/charges/discounts/header task state for this order */
  getAllocatedLineIds: (orderId: string) => string[];
  getChargesDoneLineIds: (orderId: string) => string[];
  getDiscountsDoneLineIds: (orderId: string) => string[];
  getHeaderTasksDone: (orderId: string) => string[];
  /** Current allocation line context (for allocation page). Not persisted. */
  allocationLine: {
    orderLineKey: string;
    lineId: string;
    itemId: string;
    quantity: string;
    shipNode: string;
    unitOfMeasure: string;
    orderedQty: string;
  } | null;
  setAllocationLine: (line: OrderState['allocationLine']) => void;
  /** Set which order is current (e.g. when switching tabs) */
  setCurrentOrderId: (orderId: string | null) => void;
}

export const useOrderDataStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orderdata: [],
      currentOrderId: null,

      addOrder: orderId =>
        set(state => {
          const exists = state.orderdata.some(o => o.orderId === orderId);
          if (exists) {
            return { currentOrderId: orderId };
          }
          return {
            orderdata: [
              ...state.orderdata,
              { orderId, data: defaultOrderData() },
            ],
            currentOrderId: orderId,
          };
        }),
      setCustomerSelectForOrder: (orderId, data) =>
        set(state => ({
          orderdata: state.orderdata.map(o =>
            o.orderId === orderId
              ? { ...o, data: { ...o.data, customerSelect: data } }
              : o
          ),
        })),
      getCustomerSelect: orderId =>
        get().orderdata.find(o => o.orderId === orderId)?.data.customerSelect,

      addCustomerNoteForOrder: (orderId, note) =>
        set(state => {
          const order = state.orderdata.find(o => o.orderId === orderId);
          if (!order) return state;
          const notes = order.data.customerNotes;
          return {
            orderdata: state.orderdata.map(o =>
              o.orderId === orderId
                ? { ...o, data: { ...o.data, customerNotes: [...notes, note] } }
                : o
            ),
          };
        }),
      getCustomerNotesForOrder: orderId =>
        get().orderdata.find(o => o.orderId === orderId)?.data.customerNotes ??
        [],
      setCartForOrder: (orderId, items) =>
        set(state => ({
          orderdata: state.orderdata.map(o =>
            o.orderId === orderId
              ? {
                  ...o,
                  data: {
                    ...o.data,
                    cart: { ...o.data.cart, cartItems: items },
                  },
                }
              : o
          ),
        })),
      addCartItemToOrder: (orderId, item) =>
        set(state => ({
          orderdata: state.orderdata.map(o =>
            o.orderId === orderId
              ? {
                  ...o,
                  data: {
                    ...o.data,
                    cart: {
                      ...o.data.cart,
                      cartItems: [...o.data.cart.cartItems, item],
                    },
                  },
                }
              : o
          ),
        })),
      getCartForOrder: orderId =>
        get().orderdata.find(o => o.orderId === orderId)?.data.cart.cartItems,

      removeCartItemFromOrder: (orderId, lineId) =>
        set(state => ({
          orderdata: state.orderdata.map(o => {
            if (o.orderId !== orderId) return o;
            const c = o.data.cart;
            return {
              ...o,
              data: {
                ...o.data,
                cart: {
                  ...c,
                  cartItems: c.cartItems.filter(
                    (item: Record<string, unknown>) => item.lineId !== lineId
                  ),
                  allocatedLineIds: c.allocatedLineIds.filter(
                    id => id !== lineId
                  ),
                  chargesDoneLineIds: c.chargesDoneLineIds.filter(
                    id => id !== lineId
                  ),
                  discountsDoneLineIds: c.discountsDoneLineIds.filter(
                    id => id !== lineId
                  ),
                },
              },
            };
          }),
        })),

      updateCartItemQuantityInOrder: (orderId, lineId, quantity) =>
        set(state => ({
          orderdata: state.orderdata.map(o => {
            if (o.orderId !== orderId) return o;
            const cart = o.data.cart.cartItems;
            const currentPrice = (
              cart.find(
                (c: Record<string, unknown>) => c.lineId === lineId
              ) as Record<string, unknown>
            )?.currentPrice as string | undefined;
            const price = parseFloat(currentPrice ?? '0') || 0;
            const qty = parseFloat(quantity) || 0;
            const nextCart = cart.map((item: Record<string, unknown>) =>
              item.lineId === lineId
                ? { ...item, quantity, lineTotal: (qty * price).toFixed(2) }
                : item
            );
            return {
              ...o,
              data: {
                ...o.data,
                cart: { ...o.data.cart, cartItems: nextCart },
              },
            };
          }),
        })),

      markLineAllocatedForOrder: (orderId, lineId) =>
        set(state => ({
          orderdata: state.orderdata.map(o => {
            if (o.orderId !== orderId) return o;
            const list = o.data.cart.allocatedLineIds;
            return {
              ...o,
              data: {
                ...o.data,
                cart: {
                  ...o.data.cart,
                  allocatedLineIds: list.includes(lineId)
                    ? list
                    : [...list, lineId],
                },
              },
            };
          }),
        })),

      markLineChargesDoneForOrder: (orderId, lineId) =>
        set(state => ({
          orderdata: state.orderdata.map(o => {
            if (o.orderId !== orderId) return o;
            const list = o.data.cart.chargesDoneLineIds;
            return {
              ...o,
              data: {
                ...o.data,
                cart: {
                  ...o.data.cart,
                  chargesDoneLineIds: list.includes(lineId)
                    ? list
                    : [...list, lineId],
                },
              },
            };
          }),
        })),

      markLineDiscountsDoneForOrder: (orderId, lineId) =>
        set(state => ({
          orderdata: state.orderdata.map(o => {
            if (o.orderId !== orderId) return o;
            const list = o.data.cart.discountsDoneLineIds;
            return {
              ...o,
              data: {
                ...o.data,
                cart: {
                  ...o.data.cart,
                  discountsDoneLineIds: list.includes(lineId)
                    ? list
                    : [...list, lineId],
                },
              },
            };
          }),
        })),

      markHeaderTaskDoneForOrder: (orderId, taskId) =>
        set(state => ({
          orderdata: state.orderdata.map(o => {
            if (o.orderId !== orderId) return o;
            const list = o.data.headerTasksDone;
            return {
              ...o,
              data: {
                ...o.data,
                headerTasksDone: list.includes(taskId)
                  ? list
                  : [...list, taskId],
              },
            };
          }),
        })),

      getAllocatedLineIds: orderId =>
        get().orderdata.find(o => o.orderId === orderId)?.data.cart
          .allocatedLineIds ?? [],
      getChargesDoneLineIds: orderId =>
        get().orderdata.find(o => o.orderId === orderId)?.data.cart
          .chargesDoneLineIds ?? [],
      getDiscountsDoneLineIds: orderId =>
        get().orderdata.find(o => o.orderId === orderId)?.data.cart
          .discountsDoneLineIds ?? [],
      getHeaderTasksDone: orderId =>
        get().orderdata.find(o => o.orderId === orderId)?.data
          .headerTasksDone ?? [],

      allocationLine: null,
      setAllocationLine: line => set({ allocationLine: line }),

      setCurrentOrderId: orderId => set({ currentOrderId: orderId }),
    }),
    {
      name: 'order-data-store',
      storage: createJSONStorage(() => localStorage),
      partialize: state => ({
        orderdata: state.orderdata,
        // currentOrderId not persisted (UI-only for now)
      }),
      migrate: (persisted: unknown, _version: number) => {
        const raw = persisted as { orderdata?: unknown[] };
        if (!raw?.orderdata || !Array.isArray(raw.orderdata))
          return persisted as OrderState;
        const orderdata: OrderEntry[] = raw.orderdata.map((o: unknown) => {
          const item = o as Record<string, unknown>;
          const orderId = item.orderId as string;
          if (item.data && typeof item.data === 'object') {
            const d = item.data as Record<string, unknown>;
            if (d.cart && typeof d.cart === 'object')
              return { orderId, data: item.data } as OrderEntry;
            d.cart = {
              cartItems: (d.cartItems as Record<string, unknown>[]) ?? [],
              allocatedLineIds: (d.allocatedLineIds as string[]) ?? [],
              chargesDoneLineIds: (d.chargesDoneLineIds as string[]) ?? [],
              discountsDoneLineIds: (d.discountsDoneLineIds as string[]) ?? [],
            };
            delete d.cartItems;
            delete d.allocatedLineIds;
            delete d.chargesDoneLineIds;
            delete d.discountsDoneLineIds;
            return { orderId, data: d } as unknown as OrderEntry;
          }
          return {
            orderId,
            data: {
              customerSelect:
                (item.customerSelect as Record<string, unknown>) ?? {},
              customerNotes: (item.customerNotes as CustomerNoteItem[]) ?? [],
              cart: {
                cartItems: (item.cartItems as Record<string, unknown>[]) ?? [],
                allocatedLineIds: (item.allocatedLineIds as string[]) ?? [],
                chargesDoneLineIds: (item.chargesDoneLineIds as string[]) ?? [],
                discountsDoneLineIds:
                  (item.discountsDoneLineIds as string[]) ?? [],
              },
              headerTasksDone: (item.headerTasksDone as string[]) ?? [],
            },
          };
        });
        return { ...raw, orderdata } as OrderState;
      },
      version: 2,
    }
  )
);
