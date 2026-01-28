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
    <div className="self-stretch flex flex-col justify-start items-center gap-2 mb-2">
      {items.map((item, index) => {
        const isActive = isItemActive(item);

        return (
          <MenuItem
            key={index}
            item={item}
            isActive={isActive}
            onItemClick={onItemClick}
            variant="background"
          />
        );
        // (
        //   <button
        //     key={index}
        //     onClick={() => onItemClick(item)}
        //     className="self-stretch flex flex-col justify-start items-center gap-1.5 group"
        //   >
        //     <div className="self-stretch inline-flex justify-center items-center gap-1.5">
        //       <div
        //         className={cn(
        //           'w-10 h-10 relative rounded-md overflow-hidden flex items-center justify-center transition-colors bg-gray-100',
        //           isActive ? 'bg-tertiary' : 'group-hover:bg-tertiary'
        //         )}
        //       >
        //         <IconComponent
        //           className={cn([
        //             'w-5 h-5 group-hover:text-tertiary-foreground transition-all',
        //             isActive ? 'text-tertiary-foreground' : '',
        //           ])}
        //         />
        //       </div>
        //     </div>
        //     <p
        //       className={cn(
        //         'self-stretch text-center justify-center text-[11px] uppercase leading-3 tracking-wide transition-colors whitespace-pre-line',
        //         isActive
        //           ? 'text-tertiary font-semibold'
        //           : 'text-gray-500 font-normal group-hover:text-tertiary group-hover:font-semibold'
        //       )}
        //     >
        //       {item.name}
        //     </p>
        //   </button>
        // );
      })}
    </div>
  );
};

export default QuickLinks;
