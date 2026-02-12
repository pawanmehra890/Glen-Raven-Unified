import { type INavigationItem } from '@/constants/navigation';
import { useAuthStore, useTabsStore } from '@glen-raven/shared';
import MenuItem from '@/components/layouts/dashboard/leftsidebar/menu-item';
import { useMenuItems } from '@/hooks';

const Menus = () => {
  const { activeTabId } = useTabsStore();
  const authUser = useAuthStore(state => state.user);

  const isItemActive = (item: INavigationItem) => {
    if (item.isHome) {
      return activeTabId === null;
    }
    return activeTabId === item.id;
  };

  const menuItems = useMenuItems(authUser?.role || '');

  return (
    <div className="self-stretch flex flex-col justify-start items-center gap-1.5">
      <div className="opacity-50 justify-start text-Grey-600 text-xs font-normal leading-3 tracking-wide">
        MENU
      </div>

      {menuItems &&
        menuItems.map(item => {
          const isActive = isItemActive(item);

          return <MenuItem key={item.id} item={item} isActive={isActive} />;
        })}
    </div>
  );
};

export default Menus;
