import { type INavigationItem } from '@/constants/navigation';
import { cn } from '@/lib/utils';

interface IMenuItemProps {
  item: INavigationItem;
  isActive: boolean;
  onItemClick: (item: INavigationItem) => void;
  variant?: 'default' | 'bordered' | 'background';
}

const MenuItem: React.FC<IMenuItemProps> = ({
  item,
  isActive,
  onItemClick,
  variant = 'default',
}) => {
  const IconComponent = item.icon;

  return (
    <button
      onClick={() => onItemClick(item)}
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
          'self-stretch text-center justify-center text-[12px] uppercase leading-3 tracking-wide transition-colors whitespace-pre-line',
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
