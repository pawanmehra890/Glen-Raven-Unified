import { ChevronLeftIcon } from '@/assets/icons';
import QuickLinks from '@/components/layouts/dashboard/leftsidebar/drawer/quick-links';
import Menus from '@/components/layouts/dashboard/leftsidebar/drawer/menus';
import Divider from '@/components/divider';
import Status from '@/components/layouts/dashboard/leftsidebar/status';
import type { OnMenuItemClick } from '@/constants/navigation';

interface ILeftSidebarDrawerProps {
  setShowDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  onMenuItemClick?: OnMenuItemClick;
}

const LeftSidebarDrawer: React.FC<ILeftSidebarDrawerProps> = ({
  setShowDrawer,
  onMenuItemClick,
}) => {
  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40"
        onClick={() => setShowDrawer(false)}
      />

      {/* Drawer */}
      <div className="fixed top-14 left-0 w-64 h-[calc(100vh-48px)] bg-white shadow-lg z-50 border-r border-slate-200">
        <div className="px-6 py-8 bg-white space-y-6 h-full overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {/* Menu Items Section */}
          <Menus
            setShowDrawer={setShowDrawer}
            onMenuItemClick={onMenuItemClick}
          />

          {/* Divider */}
          <Divider />

          {/* Quick Links Section */}
          <QuickLinks
            setShowDrawer={setShowDrawer}
            onMenuItemClick={onMenuItemClick}
          />

          <Status variant="horizontal" />
        </div>

        {/* Top Right Corner Button */}
        <button
          className="w-6 h-6 top-0 right-0 absolute bg-tertiary rounded-bl-[10px] flex flex-col justify-center items-center gap-2.5 hover:bg-tertiary/90 transition-colors"
          onClick={() => setShowDrawer(prev => !prev)}
        >
          <ChevronLeftIcon className="w-5 h-5 text-tertiary-foreground" />
        </button>
      </div>
    </>
  );
};

export default LeftSidebarDrawer;
