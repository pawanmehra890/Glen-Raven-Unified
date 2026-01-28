import { type IMenuItem } from '@/constants/navigation';
import MenuItem from '@/components/layouts/dashboard/leftsidebar/menu-item';

interface IMenusProps {
  items: IMenuItem[];
  onItemClick: (item: IMenuItem) => void;
  isItemActive: (item: IMenuItem) => boolean;
}

const Menus: React.FC<IMenusProps> = ({ items, onItemClick, isItemActive }) => {
  return (
    <div className="self-stretch flex flex-col justify-start items-center gap-1.5">
      <div className="opacity-50 justify-start text-Grey-600 text-xs font-normal leading-3 tracking-wide">
        MENU
      </div>

      {items.map((item, index) => {
        const isActive = isItemActive(item);

        return (
          <MenuItem
            key={index}
            item={item}
            isActive={isActive}
            onItemClick={onItemClick}
          />
        );
      })}
    </div>
  );
};

export default Menus;
