import { type INavigationItem } from '@/constants/navigation';
import { useAuthStore, useTabsStore } from '@glen-raven/shared';
import MenuItem from '@/components/layouts/dashboard/leftsidebar/menu-item';
import { useActionItems } from '@/hooks';

interface IQuickLinksProps {
  setShowDrawer: React.Dispatch<React.SetStateAction<boolean>>;
}

const QuickLinks: React.FC<IQuickLinksProps> = ({ setShowDrawer }) => {
  const { activeTabId } = useTabsStore();
  const authUser = useAuthStore(state => state.user);

  const isItemActive = (item: INavigationItem) => {
    if (item.isHome) {
      return activeTabId === null;
    }
    return activeTabId === item.id;
  };

  const actionItems = useActionItems(authUser?.role || '');

  // Don't render the section if there are no action items
  if (!actionItems || actionItems.length === 0) return null;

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
                variant="bordered"
              />
            );
          })}
      </div>
    </div>
  );
};

export default QuickLinks;
