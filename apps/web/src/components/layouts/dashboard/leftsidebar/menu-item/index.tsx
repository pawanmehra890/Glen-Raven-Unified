import { type INavigationItem } from '@/constants/navigation';
import { cn } from '@/lib/utils';
import { useTabsStore } from '@glen-raven/shared';
import type { OnMenuItemClick } from '@/constants/navigation';

interface IMenuItemProps {
  item: INavigationItem;
  isActive: boolean;
  variant?: 'default' | 'bordered' | 'background';
  onAfterClick?: () => void;
  onMenuItemClick?: OnMenuItemClick;
}

const MenuItem: React.FC<IMenuItemProps> = ({
  item,
  isActive,
  variant = 'default',
  onAfterClick,
  onMenuItemClick,
}) => {
  const { addTab, goToHome } = useTabsStore();

  const IconComponent = item.icon;

  const handleMenuClick = (item: INavigationItem) => {
    if (item.isHome) {
      goToHome();
    } else {
      onMenuItemClick?.(item.id);
      if (item.getContent) {
        addTab({
          id: item.id,
          title: item.name.replace('\n', ' '),
          content: item.getContent(),
        });
      }
    }
    onAfterClick?.();
  };

  return (
    <button
      onClick={() => handleMenuClick(item)}
      className="self-stretch flex flex-col justify-start items-center gap-1.5 group"
    >
      <div className="self-stretch inline-flex justify-center items-center gap-1.5">
        <div
          className={cn(
            'w-10 h-10 relative rounded-md overflow-hidden flex items-center justify-center transition-colors',
            variant === 'default' && 'bg-white',
            variant === 'bordered' &&
              'shadow-[0px_0px_5px_0px_rgba(0,0,0,0.08)]',
            variant === 'background' && 'bg-gray-100',
            isActive ? 'bg-tertiary' : 'group-hover:bg-tertiary'
          )}
        >
          <IconComponent
            className={cn([
              'w-5 h-5 group-hover:text-tertiary-foreground transition-all',
              isActive ? 'text-tertiary-foreground' : '',
            ])}
          />
        </div>
      </div>
      <p
        className={cn(
          'self-stretch text-center justify-center text-[12px] uppercase leading-tight tracking-wide transition-colors whitespace-pre-line',
          isActive
            ? 'text-tertiary font-semibold'
            : 'text-gray-500 font-normal group-hover:text-tertiary group-hover:font-semibold'
        )}
      >
        {item.name}
      </p>
    </button>
  );
};

export default MenuItem;
