import {
  actionItems,
  drawerMenuItems,
  type IDrawerMenuItem,
  type IActionItem,
} from '@/constants/navigation';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeftIcon } from '@/assets/icons';
import QuickLinks from '@/components/layouts/dashboard/leftsidebar/drawer/quick-links';
import Menus from '@/components/layouts/dashboard/leftsidebar/drawer/menus';
import Divider from '@/components/divider';

interface ILeftSidebarDrawerProps {
  setShowDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  addTab: (tab: {
    id: string;
    title: string;
    content: React.ReactNode;
  }) => void;
  activeTabId: string | null;
  goToHome: () => void;
}

const LeftSidebarDrawer: React.FC<ILeftSidebarDrawerProps> = ({
  setShowDrawer,
  addTab,
  activeTabId,
  goToHome,
}) => {
  const navigate = useNavigate();
  const [expandedItems, setExpandedItems] = useState<number[]>([]);

  const toggleExpanded = (index: number) => {
    setExpandedItems(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  // Check if an item is active based on activeTabId
  const isItemActive = (id: string) => {
    if (id === 'home') {
      return activeTabId === null;
    }
    return activeTabId === id;
  };

  // Check if a child item is active
  const isChildActive = (id: string) => {
    return activeTabId === id;
  };

  const handleMenuItemClick = (
    item: IDrawerMenuItem,
    child?: {
      id: string;
      name: string;
      path?: string;
      getContent?: () => React.ReactNode;
    }
  ) => {
    if (item.id === 'home') {
      // Navigate to home
      goToHome();
      navigate('/');
      setShowDrawer(false);
    } else {
      // Open as tab using getContent
      const id = child?.id || item.id;
      const title = child?.name || item.name;
      const getContent = child?.getContent || item.getContent;

      if (getContent) {
        addTab({
          id: id,
          title: title,
          content: getContent(),
        });
      }
      setShowDrawer(false);
    }
  };

  const handleQuickLinkClick = (item: IActionItem) => {
    if (item.getContent) {
      addTab({
        id: item.id,
        title: item.name,
        content: item.getContent(),
      });
    }
    setShowDrawer(false);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40"
        onClick={() => setShowDrawer(false)}
      />

      {/* Drawer */}
      <div className="fixed top-14 left-0 w-64 h-full bg-white shadow-lg z-50 border-r border-slate-200">
        <div className="px-6 py-8 bg-white flex flex-col gap-6 h-full overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {/* Menu Items Section */}
          <Menus
            items={drawerMenuItems}
            expandedItems={expandedItems}
            toggleExpanded={toggleExpanded}
            onItemClick={handleMenuItemClick}
            isItemActive={isItemActive}
            isChildActive={isChildActive}
          />

          {/* Divider */}
          <Divider />

          {/* Quick Links Section */}
          <QuickLinks
            items={actionItems}
            onItemClick={handleQuickLinkClick}
            isItemActive={(item: IActionItem) => isItemActive(item.id)}
          />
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
