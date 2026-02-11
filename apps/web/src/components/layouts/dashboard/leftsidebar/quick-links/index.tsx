import { getActionItems, type INavigationItem } from '@/constants/navigation';
import { useAuthStore, useTabsStore } from '@glen-raven/shared';
import MenuItem from '@/components/layouts/dashboard/leftsidebar/menu-item';
import type { OnMenuItemClick } from '@/constants/navigation';

interface IQuickLinksProps {
  onMenuItemClick?: OnMenuItemClick;
}

const QuickLinks: React.FC<IQuickLinksProps> = ({ onMenuItemClick }) => {
  const { activeTabId } = useTabsStore();
  const authUser = useAuthStore(state => state.user);

  const isItemActive = (item: INavigationItem) => {
    if (item.isHome) {
      return activeTabId === null;
    }
    return activeTabId === item.id;
  };

  const actionItems = getActionItems(authUser?.role || '');

  if (!actionItems || actionItems.length === 0) {
    return null; // Don't render the section if there are no action items
  }

  return (
    <div className="self-stretch flex flex-col justify-start items-center gap-4 mb-2">
      {actionItems &&
        actionItems.map(item => {
          const isActive = isItemActive(item);

          return (
            <MenuItem
              key={item.id}
              item={item}
              isActive={isActive}
              variant="background"
              onMenuItemClick={onMenuItemClick}
            />
          );
        })}
    </div>
  );
};

export default QuickLinks;
