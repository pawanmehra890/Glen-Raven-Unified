import { type INavigationItem, getMenuItems } from '@/constants/navigation';
import { useState } from 'react';
import { useTabsStore, useAuthStore } from '@glen-raven/shared';
import { cn } from '@/lib/utils';
import { ChevronDownIcon, ChevronUpIcon } from '@/assets/icons';
import type { OnMenuItemClick } from '@/constants/navigation';

interface IMenusProps {
  setShowDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  onMenuItemClick?: OnMenuItemClick;
}

const Menus: React.FC<IMenusProps> = ({
  setShowDrawer,
  onMenuItemClick,
}) => {
  const { addTab, activeTabId, goToHome } = useTabsStore();
  const authUser = useAuthStore(state => state.user);
  const [expandedItems, setExpandedItems] = useState<number[]>([]);

  const menuItems = getMenuItems(authUser?.role || '');

  const toggleExpanded = (index: number) => {
    setExpandedItems(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const isItemActive = (id: string) => {
    if (id === 'home') {
      return activeTabId === null;
    }
    return activeTabId === id;
  };

  const isChildActive = (id: string) => {
    return activeTabId === id;
  };

  const handleMenuItemClick = (
    item: INavigationItem,
    child?: {
      id: string;
      name: string;
      path?: string;
      getContent?: () => React.ReactNode;
    }
  ) => {
    if (item.id === 'home') {
      goToHome();
      setShowDrawer(false);
    } else {
      const id = child?.id || item.id;
      const title = child?.name || item.name;
      const getContent = child?.getContent || item.getContent;

      onMenuItemClick?.(id);

      if (getContent) {
        addTab({
          id: id,
          title: title,
          content: getContent(),
        });
      }
      setShowDrawer(false);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      {menuItems &&
        menuItems.map((item, index) => {
          const isExpanded = expandedItems.includes(index);
          const hasChildren = item.children && item.children.length > 0;
          const isActive = isItemActive(item.id);
          const IconComponent = item.icon;

          return (
            <div key={index} className="flex flex-col">
              {hasChildren ? (
                <button
                  onClick={() => toggleExpanded(index)}
                  className={cn(
                    'p-2 rounded-md flex items-center justify-between gap-3 transition-colors w-full text-left',
                    isExpanded
                      ? 'bg-tertiary text-white'
                      : 'text-gray-500 hover:bg-gray-100'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <IconComponent className={cn('w-5 h-5 transition-all')} />
                    <span
                      className={cn(
                        'justify-start text-base font-normal',
                        isExpanded ? 'text-white' : 'text-gray-500'
                      )}
                    >
                      {item.name}
                    </span>
                  </div>

                  {isExpanded ? (
                    <ChevronUpIcon
                      height={12}
                      width={12}
                      className="transition-transform"
                    />
                  ) : (
                    <ChevronDownIcon
                      height={12}
                      width={12}
                      className="transition-transform"
                    />
                  )}
                </button>
              ) : (
                <button
                  onClick={() => handleMenuItemClick(item)}
                  className={cn(
                    'p-2 rounded-md flex items-center gap-3 transition-colors w-full text-left',
                    isActive
                      ? 'bg-tertiary text-white'
                      : 'text-gray-500 hover:bg-gray-100'
                  )}
                >
                  <IconComponent className={cn('w-5 h-5 transition-all')} />
                  <span
                    className={cn(
                      'justify-start text-base font-normal',
                      isActive ? 'text-white' : 'text-gray-500'
                    )}
                  >
                    {item.name}
                  </span>
                </button>
              )}

              {/* Nested Children */}
              {hasChildren && isExpanded && (
                <div className="ml-5 mt-1 flex flex-col gap-1 border-l-2 border-gray-200 pl-6">
                  {item.children!.map((child, childIndex) => {
                    const isChildActiveState = isChildActive(child.id);
                    return (
                      <button
                        key={childIndex}
                        onClick={() => handleMenuItemClick(item, child)}
                        className={cn(
                          'p-1.5 rounded-md text-sm transition-colors w-full text-left',
                          isChildActiveState
                            ? 'bg-tertiary/20 text-tertiary font-semibold'
                            : 'text-gray-600 hover:bg-gray-100'
                        )}
                      >
                        {child.name}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
    </div>
  );
};

export default Menus;
