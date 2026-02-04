import { type INavigationItem } from '@/constants/navigation';
import { useTabsStore } from '@glen-raven/shared';
import MenuItem from '@/components/layouts/dashboard/leftsidebar/menu-item';
import { actionItems } from '@/constants/navigation';

interface IQuickLinksProps {
  setShowDrawer: React.Dispatch<React.SetStateAction<boolean>>;
}

const QuickLinks: React.FC<IQuickLinksProps> = ({ setShowDrawer }) => {
  const { addTab, activeTabId } = useTabsStore();

  const isItemActive = (item: INavigationItem) => {
    if (item.isHome) {
      return activeTabId === null;
    }
    return activeTabId === item.id;
  };

  const handleQuickLinkClick = (item: INavigationItem) => {
    if (item.getContent) {
      addTab({
        id: item.id,
        title: item.name,
        content: item.getContent(),
      });
    }
    setShowDrawer(false);
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="text-gray-500 text-xs font-semibold uppercase tracking-wide mb-2">
        Quick Links
      </div>
      <div className="grid grid-cols-2 gap-3">
        {actionItems.map((item, index) => {
          const isActive = isItemActive(item);

          return (
            <MenuItem
              key={index}
              item={item}
              isActive={isActive}
              onItemClick={handleQuickLinkClick}
              variant="bordered"
            />
          );
        })}
      </div>
    </div>
  );
};

export default QuickLinks;
