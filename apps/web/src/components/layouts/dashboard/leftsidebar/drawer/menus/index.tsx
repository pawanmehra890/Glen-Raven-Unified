import { type IDrawerMenuItem } from '@/constants/navigation';
import { cn } from '@/lib/utils';
import { ChevronDownIcon, ChevronUpIcon } from '@/assets/icons';

interface IMenusProps {
  items: IDrawerMenuItem[];
  expandedItems: number[];
  toggleExpanded: (index: number) => void;
  onItemClick: (
    item: IDrawerMenuItem,
    child?: {
      id: string;
      name: string;
      path?: string;
      getContent?: () => React.ReactNode;
    }
  ) => void;
  isItemActive: (id: string) => boolean;
  isChildActive: (id: string) => boolean;
}

const Menus: React.FC<IMenusProps> = ({
  items,
  expandedItems,
  toggleExpanded,
  onItemClick,
  isItemActive,
  isChildActive,
}) => {
  return (
    <div className="flex flex-col gap-2">
      {items.map((item, index) => {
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
                onClick={() => onItemClick(item)}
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
                      onClick={() => onItemClick(item, child)}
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
