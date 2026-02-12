import { useEffect } from 'react';

import { ChevronDownIcon } from '@/assets/icons';
import Logo from '@/assets/images/logo.png';
import { Link, useNavigate } from 'react-router';
import user from '@/assets/images/user.png';
import {
  useAuthStore,
  useTabsStore,
  useBreadcrumbStore,
  useWebLogout,
  type ITab,
} from '@glen-raven/shared';
import { BASE_BREADCRUMBS } from '@glen-raven/shared/utils';
import Breadcrumb from '@/components/layouts/dashboard/breadcrumb';
import { getTabContent } from '@/utils/tabContentMap';

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';

const Header = () => {
  const { tabs, activeTabId, updateTabContent } = useTabsStore();
  const setBreadcrumb = useBreadcrumbStore(s => s.setBreadcrumb);

  // Sync breadcrumb when active tab changes
  useEffect(() => {
    if (activeTabId === null) {
      setBreadcrumb([BASE_BREADCRUMBS.HOME]);
    } else {
      const activeTab = tabs.find(t => t.id === activeTabId);
      if (activeTab?.breadcrumb && activeTab.breadcrumb.length > 0) {
        setBreadcrumb(activeTab.breadcrumb);
      } else {
        setBreadcrumb([
          BASE_BREADCRUMBS.HOME,
          { label: activeTab?.title ?? 'Tab', tabId: activeTabId },
        ]);
      }
    }
  }, [activeTabId, tabs, setBreadcrumb]);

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

  const authUser = useAuthStore(state => state.user);
  const clearAuth = useAuthStore(state => state.clearAuth);
  const clearEnvToken = useAuthStore(state => state.clearEnvToken);
  const clearTabs = useTabsStore(state => state.clearTabs);
  const clearBreadcrumb = useBreadcrumbStore(state => state.setBreadcrumb);
  const navigate = useNavigate();

  const { mutate: logoutUser, isSubmitting: isLoggingOut } = useWebLogout({
    onSuccess: () => {
      // Clear all stores after successful logout
      clearAuth();
      clearEnvToken();
      clearTabs();
      clearBreadcrumb([{ label: 'Home', tabId: null }]);

      // Navigate to login page
      navigate('/auth/login');
    },
    onError: error => {
      console.error('Logout failed:', error);
      // Even if logout API fails, clear local state and navigate
      // clearAuth();
      // clearEnvToken();
      // clearTabs();
      // clearBreadcrumb([{ label: 'Home', tabId: null }]);
      // navigate('/auth/login');
    },
  });

  const handleSignOut = () => {
    // Get user data for logout payload
    const userId = authUser?.id || authUser?.email || '';
    const sessionId = useAuthStore.getState().accessToken || '';

    // Call logout API
    logoutUser({
      UserId: userId,
      SessionId: sessionId,
    });
  };

  return (
    <div className="px-6 py-2 bg-white border-b border-slate-200 inline-flex flex-col justify-start items-center gap-2">
      <div className="self-stretch h-10 inline-flex justify-between items-center">
        <div className="w-[703.50px] flex justify-start items-center gap-3">
          <Link to="/" className="w-28 relative">
            <img src={Logo} alt="Trivantage Logo" />
          </Link>
          <Breadcrumb />
        </div>
        <Popover>
          <PopoverTrigger asChild>
            <button className="flex justify-start items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
              <img src={user} alt="User" className="w-7 h-7 rounded-full" />
              <div className="flex justify-start items-center gap-4">
                <div className="text-center justify-start text-slate-950 text-sm font-normal leading-5">
                  {authUser?.firstName || 'User'}
                </div>
              </div>
              <ChevronDownIcon className="inline-block w-3 h-2" />
            </button>
          </PopoverTrigger>
          <PopoverContent
            align="end"
            className="bg-white opacity-100 backdrop-blur-none w-48 shadow-lg border border-gray-200 z-9999"
          >
            <div className="flex flex-col gap-2">
              <Button
                onClick={handleSignOut}
                variant="outline"
                disabled={isLoggingOut}
              >
                {isLoggingOut ? 'Signing Out...' : 'Sign Out'}
              </Button>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
};

export default Header;
