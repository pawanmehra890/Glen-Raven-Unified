import { type INavigationItem } from '@/constants/navigation';
import { useTabsStore } from '@glen-raven/shared';
import MenuItem from '@/components/layouts/dashboard/leftsidebar/menu-item';
import { actionItems } from '@/constants/navigation';

const QuickLinks = () => {
  const { activeTabId } = useTabsStore();

  const isItemActive = (item: INavigationItem) => {
    if (item.isHome) {
      return activeTabId === null;
    }
    return activeTabId === item.id;
  };

  return (
    <div className="self-stretch flex flex-col justify-start items-center gap-2 mb-2">
      {actionItems.map(item => {
        const isActive = isItemActive(item);

        return (
          <MenuItem
            key={item.id}
            item={item}
            isActive={isActive}
            variant="background"
          />
        );
      })}
    </div>
  );
};

export default QuickLinks;
