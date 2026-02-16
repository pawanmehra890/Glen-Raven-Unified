import { type INavigationItem } from '@/constants/navigation';
import { useState } from 'react';
import { useTabsStore, useAuthStore } from '@glen-raven/shared';
import { cn } from '@/lib/utils';
import { ChevronDownIcon, SpinnerIcon } from '@/assets/icons';
import { useMenuItems } from '@/hooks';

interface IMenusProps {
  setShowDrawer: React.Dispatch<React.SetStateAction<boolean>>;
}

const Menus: React.FC<IMenusProps> = ({ setShowDrawer }) => {
  const { addTab, activeTabId, goToHome } = useTabsStore();
  const authUser = useAuthStore(state => state.user);
  const [expandedItems, setExpandedItems] = useState<number[]>([]);

  const menuItems = useMenuItems(authUser?.role || '');

  const toggleExpanded = (index: number) => {
    setExpandedItems(prev => (prev.includes(index) ? [] : [index]));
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

  const handleMenuItemClick = async (
    item: INavigationItem,
    child?: {
      id: string;
      name: string;
      path?: string;
      loading?: boolean;
      disabled?: boolean;
      onClick?: (addTab: (tab: any) => void) => void | Promise<void>;
    }
  ) => {
    if (item.id === 'home') {
      goToHome();
      setShowDrawer(false);
    } else {
      const onClick = child?.onClick || item.onClick;

      // Call onClick handler if provided
      if (onClick) {
        await onClick(addTab);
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
                    {IconComponent && (
                      <IconComponent className={cn('w-5 h-5 transition-all')} />
                    )}
                    <span
                      className={cn(
                        'justify-start text-base font-normal',
                        isExpanded ? 'text-white' : 'text-gray-500'
                      )}
                    >
                      {item.name}
                    </span>
                  </div>

                  <ChevronDownIcon
                    height={12}
                    width={12}
                    className={cn(
                      'transition-transform duration-300 ease-in-out',
                      isExpanded && 'rotate-180'
                    )}
                  />
                </button>
              ) : (
                <button
                  onClick={() => handleMenuItemClick(item)}
                  disabled={item.disabled || item.loading}
                  className={cn(
                    'p-2 rounded-md flex items-center gap-3 transition-colors w-full text-left disabled:opacity-50 disabled:cursor-not-allowed',
                    isActive
                      ? 'bg-tertiary text-white'
                      : 'text-gray-500 hover:bg-gray-100'
                  )}
                >
                  {item.loading ? (
                    <SpinnerIcon
                      className={cn([
                        'w-5 h-5 animate-spin',
                        isActive ? 'text-white' : 'text-gray-500',
                      ])}
                      width={20}
                      height={20}
                    />
                  ) : (
                    IconComponent && (
                      <IconComponent className={cn('w-5 h-5 transition-all')} />
                    )
                  )}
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
              {hasChildren && (
                <div
                  className={cn(
                    'ml-5 flex flex-col gap-1 border-l-2 border-gray-200 pl-6 overflow-hidden transition-all duration-300 ease-in-out',
                    isExpanded
                      ? 'max-h-96 opacity-100 mt-1'
                      : 'max-h-0 opacity-0 mt-0'
                  )}
                >
                  {item.children!.map((child, childIndex) => {
                    const isChildActiveState = isChildActive(child.id);
                    // Access loading/disabled from child (children can be INavigationItem with these props)
                    const childItem = child as INavigationItem;
                    const childLoading = childItem.loading;
                    const childDisabled = childItem.disabled;

                    return (
                      <button
                        key={childIndex}
                        onClick={() => handleMenuItemClick(item, child)}
                        disabled={childDisabled || childLoading}
                        className={cn(
                          'p-1.5 rounded-md text-sm transition-colors w-full text-left flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed',
                          isChildActiveState
                            ? 'bg-tertiary/20 text-tertiary font-semibold'
                            : 'text-gray-600 hover:bg-gray-100'
                        )}
                      >
                        {child.name}
                        {childLoading && (
                          <SpinnerIcon
                            className="w-4 h-4 animate-spin text-gray-500"
                            width={16}
                            height={16}
                          />
                        )}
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
