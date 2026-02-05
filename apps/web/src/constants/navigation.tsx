import { SvgIconProps } from '@glen-raven/shared';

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
