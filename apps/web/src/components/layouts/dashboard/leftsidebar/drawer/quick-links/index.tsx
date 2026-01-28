import { type IActionItem } from '@/constants/navigation';
import MenuItem from '@/components/layouts/dashboard/leftsidebar/menu-item';

interface IQuickLinksProps {
  items: IActionItem[];
  onItemClick: (item: IActionItem) => void;
  isItemActive: (item: IActionItem) => boolean;
}

const QuickLinks: React.FC<IQuickLinksProps> = ({
  items,
  onItemClick,
  isItemActive,
}) => {
  return (
    <div className="flex flex-col gap-2">
      <div className="text-gray-500 text-xs font-semibold uppercase tracking-wide mb-2">
        Quick Links
      </div>
      <div className="grid grid-cols-2 gap-3">
        {items.map((item, index) => {
          const isActive = isItemActive(item);

          return (
            <MenuItem
              key={index}
              item={item}
              isActive={isActive}
              onItemClick={onItemClick}
              variant="bordered"
            />
          );
          // (
          //   <button
          //     key={index}
          //     onClick={() => onItemClick(item)}
          //     className="flex flex-col justify-start items-center gap-1 group"
          //   >
          //     <div className="p-2.5 bg-white rounded shadow-[0px_0px_5px_0px_rgba(0,0,0,0.08)] flex flex-col justify-start items-start gap-2.5 overflow-hidden group-hover:bg-tertiary">
          //       <IconComponent
          //         className={cn(
          //           'w-5 h-5 group-hover:text-tertiary-foreground transition-all'
          //         )}
          //       />
          //     </div>
          //     <div className="justify-start text-gray-500 text-[12px] font-medium group-hover:text-tertiary">
          //       {item.name}
          //     </div>
          //   </button>
          // );
        })}
      </div>
    </div>
  );
};

export default QuickLinks;
