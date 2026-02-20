import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * Order store. Persisted: orderdata only (in localStorage as { orderdata }).
 * UI-only (not persisted): currentOrderId, allocationLine.
 */
export interface CustomerNoteItem {
  label: string;
  value: string;
}

export interface ChargesData {
  lineLevel: Record<string, unknown>;
  headerLevel: Record<string, unknown>;
}

export interface DiscountsData {
  lineLevel: Record<string, unknown>;
  headerLevel: Record<string, unknown>;
}

export interface CartData {
  cartItems: Record<string, unknown>[]; // each item may have allocated, allocatedIds (string[]), lineLevelCharges, lineLevelDiscounts
}

export interface OrderItemData {
  draftOrderApiResponse?: Record<string, unknown>;
  customerSelect: Record<string, unknown>;
  customerNotes: CustomerNoteItem[];
  cart: CartData;
  headerTasksDone: string[];
  /** Header-level modal data (persisted). Object format from form/apply. */
  headerSpecialServices?: Record<string, unknown>;
  /** { charges: [], contactInfo?: {} } from Apply */
  headerCharges?: Record<string, unknown>;
  /** { charges: [], contactInfo?: {} } from Apply (discounts list) */
  headerDiscounts?: Record<string, unknown>;
  /** { carriers: [], deliveryInfo?: {} } from Confirm */
  carrierSelection?: Record<string, unknown>;
  /** Fulfillment method: 'shipping' | 'pickup' | 'dropship'. Default 'shipping'. */
  fulfillmentMethod?: string;
  /** Full create-draft-order API response (API.Output.Order, etc.) */
  /** GRBFFModifyFulfillmentOptions (attach customer) response */
  modifyFulfillmentResponse?: Record<string, unknown>;
  /** Charges tracking */
  charges?: ChargesData;
  /** Discounts tracking */
  discounts?: DiscountsData;
}

export interface OrderEntry {
  orderId: string;
  data: OrderItemData;
}

const defaultCartData = (): CartData => ({
  cartItems: [],
});

const defaultOrderData = (): OrderItemData => ({
  customerSelect: {},
  customerNotes: [],
  cart: defaultCartData(),
  headerTasksDone: [],
  charges: {
    lineLevel: {},
    headerLevel: {},
  },
  discounts: {
    lineLevel: {},
    headerLevel: {},
  },
});

interface OrderState {
  orderdata: OrderEntry[];
  currentOrderId: string | null;
  allocationLine: {
    orderLineKey: string;
    lineId: string;
    itemId: string;
    quantity: string;
    shipNode: string;
    unitOfMeasure: string;
    orderedQty: string;
  } | null;

  addOrder: (orderId: string) => void;
  setCustomerSelectForOrder: (
    orderId: string,
    data: Record<string, unknown>
  ) => void;
  getCustomerSelect: (orderId: string) => Record<string, unknown> | undefined;
  addCustomerNoteForOrder: (
    orderId: string,
    note: { label: string; value: string }
  ) => void;
  getCustomerNotesForOrder: (orderId: string) => CustomerNoteItem[];
  setCartForOrder: (orderId: string, items: Record<string, unknown>[]) => void;
  addCartItemToOrder: (orderId: string, item: Record<string, unknown>) => void;
  getCartForOrder: (orderId: string) => Record<string, unknown>[] | undefined;
  removeCartItemFromOrder: (orderId: string, lineId: string) => void;
  updateCartItemQuantityInOrder: (
    orderId: string,
    lineId: string,
    quantity: string
  ) => void;
  markLineAllocatedForOrder: (
    orderId: string,
    lineId: string,
    allocationIds?: string[]
  ) => void;
  getLineAllocationIdsForOrder: (orderId: string, lineId: string) => string[];
  markHeaderTaskDoneForOrder: (orderId: string, taskId: string) => void;
  getAllocatedLineIds: (orderId: string) => string[];
  getHeaderTasksDone: (orderId: string) => string[];
  setLineChargesForOrder: (
    orderId: string,
    lineId: string,
    charges: Record<string, unknown>[]
  ) => void;
  setLineDiscountsForOrder: (
    orderId: string,
    lineId: string,
    discounts: Record<string, unknown>[]
  ) => void;
  getLineChargesForOrder: (
    orderId: string,
    lineId: string
  ) => Record<string, unknown>[];
  getLineDiscountsForOrder: (
    orderId: string,
    lineId: string
  ) => Record<string, unknown>[];
  setHeaderSpecialServicesForOrder: (
    orderId: string,
    data: Record<string, unknown>
  ) => void;
  getHeaderSpecialServicesForOrder: (
    orderId: string
  ) => Record<string, unknown>;
  setHeaderChargesForOrder: (
    orderId: string,
    data: Record<string, unknown>
  ) => void;
  getHeaderChargesForOrder: (orderId: string) => Record<string, unknown>;
  setHeaderDiscountsForOrder: (
    orderId: string,
    data: Record<string, unknown>
  ) => void;
  getHeaderDiscountsForOrder: (orderId: string) => Record<string, unknown>;
  setCarrierSelectionForOrder: (
    orderId: string,
    data: Record<string, unknown>
  ) => void;
  getCarrierSelectionForOrder: (orderId: string) => Record<string, unknown>;
  setFulfillmentMethodForOrder: (orderId: string, value: string) => void;
  getFulfillmentMethodForOrder: (orderId: string) => string;
  setDraftOrderResponseForOrder: (
    orderId: string,
    response: Record<string, unknown>
  ) => void;
  getDraftOrderResponseForOrder: (
    orderId: string
  ) => Record<string, unknown> | undefined;
  setModifyFulfillmentResponseForOrder: (
    orderId: string,
    response: Record<string, unknown>
  ) => void;
  getModifyFulfillmentResponseForOrder: (
    orderId: string
  ) => Record<string, unknown> | undefined;
  setChargesForOrder: (
    orderId: string,
    level: 'lineLevel' | 'headerLevel',
    data: Record<string, unknown>
  ) => void;
  getChargesForOrder: (
    orderId: string,
    level: 'lineLevel' | 'headerLevel'
  ) => Record<string, unknown>;
  setDiscountsForOrder: (
    orderId: string,
    level: 'lineLevel' | 'headerLevel',
    data: Record<string, unknown>
  ) => void;
  getDiscountsForOrder: (
    orderId: string,
    level: 'lineLevel' | 'headerLevel'
  ) => Record<string, unknown>;
  setAllocationLine: (line: OrderState['allocationLine']) => void;
  setCurrentOrderId: (orderId: string | null) => void;
  removeOrder: (orderId: string) => void;
  clearAllOrderData: () => void;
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

      markLineAllocatedForOrder: (orderId, lineId, allocationIds) =>
        set(state => ({
          orderdata: state.orderdata.map(o => {
            if (o.orderId !== orderId) return o;
            const c = o.data.cart;
            const ids =
              Array.isArray(allocationIds) && allocationIds.length > 0
                ? allocationIds
                : [lineId];
            const cartItems = c.cartItems.map(
              (item: Record<string, unknown>) =>
                item.lineId === lineId
                  ? { ...item, allocated: true, allocatedIds: ids }
                  : item
            );
            return {
              ...o,
              data: {
                ...o.data,
                cart: { ...c, cartItems },
              },
            };
          }),
        })),
      getLineAllocationIdsForOrder: (orderId, lineId) => {
        const cart = get().orderdata.find(o => o.orderId === orderId)?.data
          .cart;
        const item = cart?.cartItems?.find(
          (i: Record<string, unknown>) => i.lineId === lineId
        ) as Record<string, unknown> | undefined;
        const ids = item?.allocatedIds;
        return Array.isArray(ids) ? ids : [];
      },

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

      getAllocatedLineIds: orderId => {
        if (!orderId) return [];
        const cart = get().orderdata.find(o => o.orderId === orderId)?.data
          .cart;
        const items = cart?.cartItems ?? [];
        return (items as Record<string, unknown>[])
          .filter(
            (i: Record<string, unknown>) =>
              (Array.isArray(i.allocatedIds) && i.allocatedIds.length > 0) ||
              i.allocated === true
          )
          .map((i: Record<string, unknown>) => i.lineId as string);
      },
      getHeaderTasksDone: orderId =>
        get().orderdata.find(o => o.orderId === orderId)?.data
          .headerTasksDone ?? [],

      setLineChargesForOrder: (orderId, lineId, charges) =>
        set(state => ({
          orderdata: state.orderdata.map(o => {
            if (o.orderId !== orderId) return o;
            const c = o.data.cart;
            const cartItems = c.cartItems.map(
              (item: Record<string, unknown>) =>
                item.lineId === lineId
                  ? { ...item, lineLevelCharges: charges }
                  : item
            );
            return {
              ...o,
              data: {
                ...o.data,
                cart: { ...c, cartItems },
              },
            };
          }),
        })),
      setLineDiscountsForOrder: (orderId, lineId, discounts) =>
        set(state => ({
          orderdata: state.orderdata.map(o => {
            if (o.orderId !== orderId) return o;
            const c = o.data.cart;
            const cartItems = c.cartItems.map(
              (item: Record<string, unknown>) =>
                item.lineId === lineId
                  ? { ...item, lineLevelDiscounts: discounts }
                  : item
            );
            return {
              ...o,
              data: {
                ...o.data,
                cart: { ...c, cartItems },
              },
            };
          }),
        })),
      getLineChargesForOrder: (orderId, lineId) => {
        const cart = get().orderdata.find(o => o.orderId === orderId)?.data
          .cart;
        const item = cart?.cartItems?.find(
          (i: Record<string, unknown>) => i.lineId === lineId
        ) as Record<string, unknown> | undefined;
        return (
          (item?.lineLevelCharges as Record<string, unknown>[] | undefined) ??
          []
        );
      },
      getLineDiscountsForOrder: (orderId, lineId) => {
        const cart = get().orderdata.find(o => o.orderId === orderId)?.data
          .cart;
        const item = cart?.cartItems?.find(
          (i: Record<string, unknown>) => i.lineId === lineId
        ) as Record<string, unknown> | undefined;
        return (
          (item?.lineLevelDiscounts as Record<string, unknown>[] | undefined) ??
          []
        );
      },

      setHeaderSpecialServicesForOrder: (orderId, data) =>
        set(state => ({
          orderdata: state.orderdata.map(o =>
            o.orderId === orderId
              ? { ...o, data: { ...o.data, headerSpecialServices: data } }
              : o
          ),
        })),
      getHeaderSpecialServicesForOrder: orderId =>
        get().orderdata.find(o => o.orderId === orderId)?.data
          .headerSpecialServices ?? {},
      setHeaderChargesForOrder: (orderId, data) =>
        set(state => ({
          orderdata: state.orderdata.map(o =>
            o.orderId === orderId
              ? { ...o, data: { ...o.data, headerCharges: data } }
              : o
          ),
        })),
      getHeaderChargesForOrder: orderId =>
        get().orderdata.find(o => o.orderId === orderId)?.data.headerCharges ??
        {},
      setHeaderDiscountsForOrder: (orderId, data) =>
        set(state => ({
          orderdata: state.orderdata.map(o =>
            o.orderId === orderId
              ? { ...o, data: { ...o.data, headerDiscounts: data } }
              : o
          ),
        })),
      getHeaderDiscountsForOrder: orderId =>
        get().orderdata.find(o => o.orderId === orderId)?.data
          .headerDiscounts ?? {},
      setCarrierSelectionForOrder: (orderId, data) =>
        set(state => ({
          orderdata: state.orderdata.map(o =>
            o.orderId === orderId
              ? { ...o, data: { ...o.data, carrierSelection: data } }
              : o
          ),
        })),
      getCarrierSelectionForOrder: orderId =>
        get().orderdata.find(o => o.orderId === orderId)?.data
          .carrierSelection ?? {},

      setFulfillmentMethodForOrder: (orderId, value) =>
        set(state => ({
          orderdata: state.orderdata.map(o =>
            o.orderId === orderId
              ? { ...o, data: { ...o.data, fulfillmentMethod: value } }
              : o
          ),
        })),
      getFulfillmentMethodForOrder: orderId =>
        get().orderdata.find(o => o.orderId === orderId)?.data
          .fulfillmentMethod ?? 'shipping',

      setDraftOrderResponseForOrder: (orderId, response) =>
        set(state => ({
          orderdata: state.orderdata.map(o =>
            o.orderId === orderId
              ? { ...o, data: { ...o.data, draftOrderApiResponse: response } }
              : o
          ),
        })),

      getDraftOrderResponseForOrder: orderId =>
        get().orderdata.find(o => o.orderId === orderId)?.data
          .draftOrderApiResponse,

      setModifyFulfillmentResponseForOrder: (
        orderId: string,
        response: Record<string, unknown>
      ) =>
        set(state => ({
          orderdata: state.orderdata.map(o =>
            o.orderId === orderId
              ? {
                  ...o,
                  data: { ...o.data, modifyFulfillmentResponse: response },
                }
              : o
          ),
        })),
      getModifyFulfillmentResponseForOrder: (orderId: string) =>
        get().orderdata.find(o => o.orderId === orderId)?.data
          .modifyFulfillmentResponse,

      setChargesForOrder: (orderId, level, data) =>
        set(state => ({
          orderdata: state.orderdata.map(o => {
            if (o.orderId !== orderId) return o;
            const charges = o.data.charges ?? {
              lineLevel: {},
              headerLevel: {},
            };
            return {
              ...o,
              data: {
                ...o.data,
                charges: { ...charges, [level]: data },
              },
            };
          }),
        })),
      getChargesForOrder: (orderId, level) => {
        const order = get().orderdata.find(o => o.orderId === orderId);
        return order?.data.charges?.[level] ?? {};
      },

      setDiscountsForOrder: (orderId, level, data) =>
        set(state => ({
          orderdata: state.orderdata.map(o => {
            if (o.orderId !== orderId) return o;
            const discounts = o.data.discounts ?? {
              lineLevel: {},
              headerLevel: {},
            };
            return {
              ...o,
              data: {
                ...o.data,
                discounts: { ...discounts, [level]: data },
              },
            };
          }),
        })),
      getDiscountsForOrder: (orderId, level) => {
        const order = get().orderdata.find(o => o.orderId === orderId);
        return order?.data.discounts?.[level] ?? {};
      },

      allocationLine: null,
      setAllocationLine: line => set({ allocationLine: line }),

      setCurrentOrderId: orderId => set({ currentOrderId: orderId }),

      removeOrder: orderId =>
        set(state => {
          const id = String(orderId ?? '')
            .replace(/^(Order\s*#?|#)/i, '')
            .trim();
          const next = state.orderdata.filter(
            o => (o.orderId ?? '').replace(/^(Order\s*#?|#)/i, '').trim() !== id
          );
          const nextCurrent =
            (state.currentOrderId ?? '')
              .replace(/^(Order\s*#?|#)/i, '')
              .trim() === id
              ? (next[0]?.orderId ?? null)
              : state.currentOrderId;
          return { orderdata: next, currentOrderId: nextCurrent };
        }),

      clearAllOrderData: () => set({ orderdata: [], currentOrderId: null }),
    }),
    {
      name: 'order-data-store',
      storage: {
        getItem: (name: string) => {
          const str = localStorage.getItem(name);
          if (str == null) return null;
          try {
            const p = JSON.parse(str) as { orderdata?: OrderEntry[] };
            const orderdata = Array.isArray(p?.orderdata) ? p.orderdata : [];
            return { state: orderdata, version: 0 };
          } catch {
            return null;
          }
        },
        setItem: (name: string, value: { state: OrderEntry[] }) => {
          try {
            localStorage.setItem(
              name,
              JSON.stringify({ orderdata: value.state })
            );
          } catch {}
        },
        removeItem: (name: string) => localStorage.removeItem(name),
      },
      partialize: state => state.orderdata,
      merge: (persisted, current) => ({
        ...current,
        orderdata: Array.isArray(persisted)
          ? (persisted as OrderEntry[])
          : current.orderdata,
      }),
      migrate: (persisted: unknown): OrderEntry[] => {
        const arr = Array.isArray(persisted)
          ? persisted
          : (persisted as { orderdata?: unknown[] })?.orderdata;
        if (!arr || !Array.isArray(arr)) return [];
        return arr.map((o: unknown) => {
          const item = o as Record<string, unknown>;
          const orderId = item.orderId as string;
          if (item.data && typeof item.data === 'object') {
            const d = item.data as Record<string, unknown>;
            if (d.cart && typeof d.cart === 'object') {
              const cart = d.cart as Record<string, unknown>;
              const chargesMap =
                (cart.lineLevelCharges as
                  | Record<string, unknown[]>
                  | undefined) ?? {};
              const discountsMap =
                (cart.lineLevelDiscounts as
                  | Record<string, unknown[]>
                  | undefined) ?? {};
              const allocatedIds =
                (cart.allocatedLineIds as string[] | undefined) ?? [];
              const items = (cart.cartItems as Record<string, unknown>[]) ?? [];
              cart.cartItems = items.map((it: Record<string, unknown>) => {
                const lineId = it.lineId as string;
                const allocated =
                  it.allocated === true || allocatedIds.includes(lineId);
                const allocatedIdsList = Array.isArray(it.allocatedIds)
                  ? it.allocatedIds
                  : allocated
                    ? [lineId]
                    : [];
                return {
                  ...it,
                  allocated,
                  allocatedIds: allocatedIdsList,
                  lineLevelCharges:
                    it.lineLevelCharges ?? chargesMap[lineId] ?? [],
                  lineLevelDiscounts:
                    it.lineLevelDiscounts ?? discountsMap[lineId] ?? [],
                };
              });
              delete cart.lineLevelCharges;
              delete cart.lineLevelDiscounts;
              delete cart.allocatedLineIds;
              return { orderId, data: item.data } as OrderEntry;
            }
            const flatAllocated = (d.allocatedLineIds as string[]) ?? [];
            const flatItems = (
              (d.cartItems as Record<string, unknown>[]) ?? []
            ).map((it: Record<string, unknown>) => {
              const lineId = it.lineId as string;
              const allocated = flatAllocated.includes(lineId);
              return {
                ...it,
                allocated,
                allocatedIds: allocated ? [lineId] : [],
              };
            });
            d.cart = { cartItems: flatItems };
            delete d.cartItems;
            delete d.allocatedLineIds;
            delete d.chargesDoneLineIds;
            delete d.discountsDoneLineIds;
            return { orderId, data: d } as unknown as OrderEntry;
          }

          const topAllocated = (item.allocatedLineIds as string[]) ?? [];
          const topItems = (
            (item.cartItems as Record<string, unknown>[]) ?? []
          ).map((it: Record<string, unknown>) => {
            const lineId = it.lineId as string;
            const allocated = topAllocated.includes(lineId);
            return {
              ...it,
              allocated,
              allocatedIds: allocated ? [lineId] : [],
            };
          });
          return {
            orderId,
            data: {
              customerSelect:
                (item.customerSelect as Record<string, unknown>) ?? {},
              customerNotes: (item.customerNotes as CustomerNoteItem[]) ?? [],
              cart: { cartItems: topItems },
              headerTasksDone: (item.headerTasksDone as string[]) ?? [],
            },
          };
        });
      },
    }
  )
);
