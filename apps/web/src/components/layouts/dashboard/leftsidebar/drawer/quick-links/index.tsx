import { getActionItems, type INavigationItem } from '@/constants/navigation';
import { useAuthStore, useTabsStore } from '@glen-raven/shared';
import MenuItem from '@/components/layouts/dashboard/leftsidebar/menu-item';
import type { OnMenuItemClick } from '@/constants/navigation';

interface IQuickLinksProps {
  setShowDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  onMenuItemClick?: OnMenuItemClick;
}

const QuickLinks: React.FC<IQuickLinksProps> = ({
  setShowDrawer,
  onMenuItemClick,
}) => {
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
    <div className="flex flex-col gap-2">
      <div className="text-gray-500 text-xs font-semibold uppercase tracking-wide mb-2">
        Quick Links
      </div>
      <div className="grid grid-cols-2 gap-3">
        {actionItems &&
          actionItems.map((item, index) => {
            const isActive = isItemActive(item);

            return (
              <MenuItem
                key={index}
                item={item}
                isActive={isActive}
                onAfterClick={() => setShowDrawer(false)}
                onMenuItemClick={onMenuItemClick}
                variant="bordered"
              />
            );
          })}
      </div>
    </div>
  );
};

export default QuickLinks;
