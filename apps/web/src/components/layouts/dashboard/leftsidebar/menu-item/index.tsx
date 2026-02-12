import { type INavigationItem } from '@/constants/navigation';
import { cn } from '@/lib/utils';
import { useTabsStore } from '@glen-raven/shared';
import { SpinnerIcon } from '@/assets/icons';

interface IMenuItemProps {
  item: INavigationItem;
  isActive: boolean;
  variant?: 'default' | 'bordered' | 'background';
  onAfterClick?: () => void;
}

const MenuItem: React.FC<IMenuItemProps> = ({
  item,
  isActive,
  variant = 'default',
  onAfterClick,
}) => {
  const { addTab, goToHome } = useTabsStore();

  const IconComponent = item.icon;

  const handleMenuClick = async (item: INavigationItem) => {
    if (item.isHome) {
      goToHome();
      onAfterClick?.();
    } else {
      // Call onClick handler if provided
      if (item.onClick) {
        await item.onClick(addTab);
        onAfterClick?.();
      }
    }
  };

  return (
    <button
      onClick={() => handleMenuClick(item)}
      disabled={item.disabled || item.loading}
      className="self-stretch flex flex-col justify-start items-center gap-1.5 group disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <div className="self-stretch inline-flex justify-center items-center gap-1.5">
        <div
          className={cn(
            'w-10 h-10 relative rounded-md overflow-hidden flex items-center justify-center transition-colors',
            variant === 'default' && 'bg-white',
            variant === 'bordered' &&
              'shadow-[0px_0px_5px_0px_rgba(0,0,0,0.08)]',
            variant === 'background' && 'bg-gray-100',
            isActive ? 'bg-tertiary' : 'group-hover:bg-tertiary',
            (item.disabled || item.loading) && 'cursor-not-allowed'
          )}
        >
          {item.loading ? (
            <SpinnerIcon
              className={cn([
                'w-5 h-5 animate-spin',
                isActive
                  ? 'text-tertiary-foreground'
                  : 'text-gray-500 group-hover:text-tertiary-foreground transition-all',
              ])}
              width={20}
              height={20}
            />
          ) : IconComponent ? (
            <IconComponent
              className={cn([
                'w-5 h-5 group-hover:text-tertiary-foreground transition-all',
                isActive ? 'text-tertiary-foreground' : '',
              ])}
            />
          ) : null}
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
