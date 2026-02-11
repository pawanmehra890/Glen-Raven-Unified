import { useState } from 'react';

import LeftSidebarDrawer from '@/components/layouts/dashboard/leftsidebar/drawer';
import Menus from '@/components/layouts/dashboard/leftsidebar/menus';
import QuickLinks from '@/components/layouts/dashboard/leftsidebar/quick-links';
import Divider from '@/components/divider';
import { ChevronRightIcon } from '@/assets/icons';
import Status from '@/components/layouts/dashboard/leftsidebar/status';
import type { OnMenuItemClick } from '@/constants/navigation';

interface ILeftSidebarProps {
  onMenuItemClick?: OnMenuItemClick;
}

const LeftSidebar: React.FC<ILeftSidebarProps> = ({
  onMenuItemClick,
}) => {
  const [showDrawer, setShowDrawer] = useState<boolean>(false);

  return (
    <aside className="w-32 relative bg-white">
      <div className="h-[calc(100vh-48px)] px-3 py-5 border-r-[0.50px] border-slate-200 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <Menus onMenuItemClick={onMenuItemClick} />

        {/* Divider */}
        <Divider className="my-5" />

        <QuickLinks onMenuItemClick={onMenuItemClick} />

        <Status />
      </div>

      {/* Top Right Corner Button */}
      <button
        className="w-6 h-6 top-0 right-0 absolute bg-tertiary rounded-bl-[10px] flex flex-col justify-center items-center gap-2.5 hover:bg-tertiary/90 transition-colors z-10"
        onClick={() => setShowDrawer(prev => !prev)}
      >
        <ChevronRightIcon className="w-5 h-5 text-tertiary-foreground" />
      </button>

      {showDrawer && (
        <LeftSidebarDrawer
          setShowDrawer={setShowDrawer}
          onMenuItemClick={onMenuItemClick}
        />
      )}
    </aside>
  );
};

export default LeftSidebar;
