import {
  menuItems,
  actionItems,
  type IMenuItem,
  type IActionItem,
} from '@/constants/navigation';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronRightIcon } from '@/assets/icons';

import LeftSidebarDrawer from '@/components/layouts/dashboard/leftsidebar/drawer';
import Menus from '@/components/layouts/dashboard/leftsidebar/menus';
import QuickLinks from '@/components/layouts/dashboard/leftsidebar/quick-links';
import Divider from '@/components/divider';

interface ILeftSidebarProps {
  addTab: (tab: {
    id: string;
    title: string;
    content: React.ReactNode;
  }) => void;
  activeTabId: string | null;
  goToHome: () => void;
}

const LeftSidebar = ({ addTab, activeTabId, goToHome }: ILeftSidebarProps) => {
  const navigate = useNavigate();

  const [showDrawer, setShowDrawer] = useState<boolean>(false);

  // Determine if an item is active based on tab or home page
  const isItemActive = (item: IMenuItem | IActionItem) => {
    if (item.isHome) {
      return activeTabId === null; // Home is active only when no tab is selected
    }
    return activeTabId === item.id; // Check against active tab ID
  };

  const handleMenuClick = (item: IMenuItem) => {
    if (item.isHome) {
      goToHome();
      navigate('/');
    } else if (item.getContent) {
      // Open as tab with content from getContent
      addTab({
        id: item.id,
        title: item.name.replace('\n', ' '),
        content: item.getContent(),
      });
    }
  };

  const handleActionClick = (item: IActionItem) => {
    if (item.getContent) {
      addTab({
        id: item.id,
        title: item.name,
        content: item.getContent(),
      });
    }
  };

  return (
    <aside className="w-32 relative bg-white inline-flex flex-col justify-start items-center gap-7 h-screen">
      <div className="flex-1 flex flex-col justify-between items-center w-full px-3 py-5  border-r-[0.50px] border-slate-200">
        <Menus
          items={menuItems}
          onItemClick={handleMenuClick}
          isItemActive={isItemActive}
        />

        {/* Divider */}
        <Divider className="my-5" />

        <QuickLinks
          items={actionItems}
          onItemClick={handleActionClick}
          isItemActive={isItemActive}
        />
      </div>

      {/* Top Right Corner Button */}
      <button
        className="w-6 h-6 top-0 right-0 absolute bg-tertiary rounded-bl-[10px] flex flex-col justify-center items-center gap-2.5 hover:bg-tertiary/90 transition-colors"
        onClick={() => setShowDrawer(prev => !prev)}
      >
        <ChevronRightIcon className="w-5 h-5 text-tertiary-foreground" />
      </button>

      {showDrawer && (
        <LeftSidebarDrawer
          setShowDrawer={setShowDrawer}
          addTab={addTab}
          activeTabId={activeTabId}
          goToHome={goToHome}
        />
      )}
    </aside>
  );
};

export default LeftSidebar;
