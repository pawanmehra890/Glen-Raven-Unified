import { SvgIconProps } from '@glen-raven/shared';
import type { ITab } from '@glen-raven/shared';

/** Function to add tab with optional API call before showing the tab */
export type TabClickHandler = (
  addTab: (tab: ITab) => void
) => void | Promise<void>;

/**
 * Navigation item interface supporting the new onClick pattern.
 *
 * @example Simple tab with static content:
 * ```typescript
 * export const useOrdersItem = (): INavigationItem => {
 *   return {
 *     id: 'orders',
 *     name: 'Orders',
 *     icon: CartIcon,
 *     onClick: (addTab) => {
 *       addTab({
 *         id: 'orders',
 *         title: 'Orders',
 *         content: <AllOrders />,
 *       });
 *     },
 *   };
 * };
 * ```
 *
 * @example Item with API call (React Query mutation):
 * ```typescript
 * export const useCreateOrderItem = (asChild = false): INavigationItem => {
 *   const { mutateAsync: createDraftOrder, isSubmitting } = useCreateDraftOrder();
 *
 *   return {
 *     id: 'create-order',
 *     name: asChild ? 'Create Order' : 'Create\nOrder',
 *     ...(asChild ? {} : { icon: CartIcon }),
 *     loading: isSubmitting,
 *     disabled: isSubmitting,
 *     onClick: async (addTab) => {
 *       try {
 *         const response = await createDraftOrder({});
 *         addTab({
 *           id: `draft-order-${response.Order.OrderNo}`,
 *           title: `Draft Order ID #${response.Order.OrderNo}`,
 *           content: <OrderDetails />,
 *           data: response.Order,
 *         });
 *       } catch (error) {
 *         console.error('Failed to create order:', error);
 *       }
 *     },
 *   };
 * };
 * ```
 *
 * @example Item with children (used in menus):
 * ```typescript
 * const orders = {
 *   ...useOrdersItem(),
 *   children: [
 *     useCreateOrderItem(true), // asChild=true removes icon and formats name
 *     useEditOrderItem(),
 *     useOrderSummaryItem(),
 *   ],
 * };
 * ```
 */

export interface INavigationItem {
  id: string;
  name: string;
  icon?: React.ComponentType<SvgIconProps>;
  isHome?: boolean;
  /** Show loading spinner when true */
  loading?: boolean;
  /** Disable the item when true */
  disabled?: boolean;
  /** Function that receives addTab and can call API then add the tab */
  onClick?: TabClickHandler;
  children?: {
    id: string;
    name: string;
    loading?: boolean;
    disabled?: boolean;
    /** Function that receives addTab and can call API then add the tab */
    onClick?: TabClickHandler;
  }[];
}

// Export menu and action items hooks
export {
  useMenuItems,
  useCallCenterMenuItems,
  useInventoryControlMenuItems,
  useItTeamMenuItems,
  usePlanningMenuItems,
  useCreditControlMenuItems,
  useInsideSalesMenuItems,
} from '@/hooks';

export {
  useActionItems,
  useCallCenterActionItems,
  useInventoryControlActionItems,
  useItTeamActionItems,
  usePlanningActionItems,
  useCreditControlActionItems,
  useInsideSalesActionItems,
} from '@/hooks';
