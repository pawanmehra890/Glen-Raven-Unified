import { getMenuItems, type INavigationItem } from '@/constants/navigation';
import { useAuthStore, useTabsStore } from '@glen-raven/shared';
import MenuItem from '@/components/layouts/dashboard/leftsidebar/menu-item';
import type { OnMenuItemClick } from '@/constants/navigation';

interface IMenusProps {
  onMenuItemClick?: OnMenuItemClick;
}

const Menus: React.FC<IMenusProps> = ({ onMenuItemClick }) => {
  const { activeTabId } = useTabsStore();
  const authUser = useAuthStore(state => state.user);

  const isItemActive = (item: INavigationItem) => {
    if (item.isHome) {
      return activeTabId === null;
    }
    return activeTabId === item.id;
  };

  const menuItems = getMenuItems(authUser?.role || '');

  return (
    <div className="self-stretch flex flex-col justify-start items-center gap-1.5">
      <div className="opacity-50 justify-start text-Grey-600 text-xs font-normal leading-3 tracking-wide">
        MENU
      </div>

      {menuItems &&
        menuItems.map(item => {
          const isActive = isItemActive(item);

          return (
            <MenuItem
              key={item.id}
              item={item}
              isActive={isActive}
              onMenuItemClick={onMenuItemClick}
            />
          );
        })}
    </div>
  );
};

export default Menus;
