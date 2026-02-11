import { SvgIconProps } from '@glen-raven/shared';

/** Called when user clicks a sidebar menu/link. Use for API calls or other logic per link (e.g. id === 'create-order'). */
export type OnMenuItemClick = (itemId: string) => void | Promise<void>;

export interface INavigationItem {
  id: string;
  name: string;
  icon: React.ComponentType<SvgIconProps>;
  isHome?: boolean;
  getContent?: () => React.ReactNode;
  children?: {
    id: string;
    name: string;
    getContent?: () => React.ReactNode;
  }[];
}

// menu items
export {
  callCenterMenuItems,
  inventoryControlMenuItems,
  itTeamMenuItems,
  planningMenuItems,
  creditControlMenuItems,
  insideSalesMenuItems,
  getMenuItems,
} from '@/constants/menuItems';

// action items
export {
  callCenterActionItems,
  inventoryControlActionItems,
  itTeamActionItems,
  planningActionItems,
  creditControlActionItems,
  insideSalesActionItems,
  getActionItems,
} from '@/constants/actionItems';
