import { Suspense, useEffect } from 'react';
import { Outlet } from 'react-router';
import { useTabsStore, type ITab } from '@glen-raven/shared';
import Header from '@/components/layouts/dashboard/header';
import LeftSidebar from '@/components/layouts/dashboard/leftsidebar';
import TabBar from '@/components/layouts/dashboard/top-bar';
import LoadingSpinner from '@/components/loading-spinner';
import { getTabContent } from '@/utils/tabContentMap';

const DashboardLayout = () => {
  const { tabs, activeTabId, updateTabContent } = useTabsStore();

  // Restore tab content after page refresh
  useEffect(() => {
    tabs.forEach((tab: ITab) => {
      if (!tab.content && tab.id) {
        const content = getTabContent(tab.id);
        if (content) {
          // Use updateTabContent to avoid changing activeTabId
          updateTabContent(tab.id, content);
        }
      }
    });
  }, []); // Run only once on mount

  return (
    <div className="h-screen flex flex-col">
      <Header />

      <div className="flex flex-1 overflow-hidden">
        <div className="overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <LeftSidebar />
        </div>

        <div className="flex-1 flex flex-col overflow-hidden">
          <TabBar />

          {/* Content Area */}
          <main className="flex-1 overflow-y-auto bg-[#F9FAFB]">
            {activeTabId === null ? (
              <Outlet />
            ) : (
              <Suspense fallback={<LoadingSpinner />}>
                {tabs.find((t: ITab) => t.id === activeTabId)?.content}
              </Suspense>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
