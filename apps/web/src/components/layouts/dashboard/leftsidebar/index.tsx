import { useState } from 'react';

import LeftSidebarDrawer from '@/components/layouts/dashboard/leftsidebar/drawer';
import Menus from '@/components/layouts/dashboard/leftsidebar/menus';
import QuickLinks from '@/components/layouts/dashboard/leftsidebar/quick-links';
import Divider from '@/components/divider';
import { ChevronRightIcon } from '@/assets/icons';
import Status from '@/components/layouts/dashboard/leftsidebar/status';

const LeftSidebar = () => {
  const [showDrawer, setShowDrawer] = useState<boolean>(false);

  return (
    <aside className="w-32 relative bg-white inline-flex flex-col justify-start items-center gap-7 h-screen">
      <div className="flex-1 flex flex-col justify-between items-center w-full px-3 py-5  border-r-[0.50px] border-slate-200">
        <Menus />

        {/* Divider */}
        <Divider className="my-5" />

        <QuickLinks />

        <Status />
      </div>

      {/* Top Right Corner Button */}
      <button
        className="w-6 h-6 top-0 right-0 absolute bg-tertiary rounded-bl-[10px] flex flex-col justify-center items-center gap-2.5 hover:bg-tertiary/90 transition-colors"
        onClick={() => setShowDrawer(prev => !prev)}
      >
        <ChevronRightIcon className="w-5 h-5 text-tertiary-foreground" />
      </button>

      {showDrawer && <LeftSidebarDrawer setShowDrawer={setShowDrawer} />}
    </aside>
  );
};

export default LeftSidebar;
