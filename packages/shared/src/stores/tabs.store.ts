import { create } from 'zustand';
import { persist, createJSONStorage, devtools } from 'zustand/middleware';

export type BreadcrumbItem = {
  label: string;
  /** null = Home, string = tab id to navigate to */
  tabId: string | null;
  /** Key for tab content (e.g. 'business-details', 'business-contact', 'product-search-cart') – used when clicking breadcrumb to restore content */
  contentKey?: string;
};

export interface ITab {
  id: string;
  title: string;
  content?: React.ReactNode; // Made optional since we can't serialize React nodes
  breadcrumb?: BreadcrumbItem[];
  data?: Record<string, any>; // Custom data to store with the tab
}

interface TabsState {
  tabs: ITab[];
  activeTabId: string | null;

  // Actions
  addTab: (tab: ITab) => void;
  updateTabContent: (
    tabId: string,
    content: React.ReactNode,
    title?: string,
    breadcrumb?: BreadcrumbItem[]
  ) => void;
  updateTabData: (tabId: string, data: Record<string, any>) => void;
  getTabData: (tabId: string) => Record<string, any> | undefined;
  closeTab: (tabId: string) => void;
  setActiveTabId: (tabId: string | null) => void;
  reorderTabs: (fromIndex: number, toIndex: number) => void;
  goToHome: () => void;
  clearTabs: () => void;
}

export const useTabsStore = create<TabsState>()(
  devtools(
    persist(
      (set, get) => ({
        tabs: [],
        activeTabId: null,

        addTab: (tab: ITab) => {
          const { tabs } = get();
          // Check if tab already exists
          const existingTabIndex = tabs.findIndex(t => t.id === tab.id);
          if (existingTabIndex !== -1) {
            // Update existing tab with new content if provided
            const updatedTabs = [...tabs];
            updatedTabs[existingTabIndex] = {
              ...updatedTabs[existingTabIndex],
              ...tab,
              content: tab.content || updatedTabs[existingTabIndex].content,
            };
            set({ tabs: updatedTabs, activeTabId: tab.id });
            return;
          }

          set({
            tabs: [...tabs, tab],
            activeTabId: tab.id,
          });
        },

        updateTabContent: (
          tabId: string,
          content: React.ReactNode,
          title?: string,
          breadcrumb?: BreadcrumbItem[]
        ) => {
          const { tabs } = get();
          const updatedTabs = tabs.map(t =>
            t.id === tabId
              ? {
                  ...t,
                  content,
                  ...(title ? { title } : {}),
                  ...(breadcrumb ? { breadcrumb } : {}),
                }
              : t
          );
          set({ tabs: updatedTabs });
        },

        updateTabData: (tabId: string, data: Record<string, any>) => {
          const { tabs } = get();
          const updatedTabs = tabs.map(t =>
            t.id === tabId
              ? {
                  ...t,
                  data: { ...t.data, ...data },
                }
              : t
          );
          set({ tabs: updatedTabs });
        },

        getTabData: (tabId: string) => {
          const { tabs } = get();
          const tab = tabs.find(t => t.id === tabId);
          return tab?.data;
        },

        closeTab: (tabId: string) => {
          const { tabs, activeTabId } = get();
          const tabIndex = tabs.findIndex(t => t.id === tabId);
          const newTabs = tabs.filter(t => t.id !== tabId);

          // If closing active tab, switch to another tab or home
          let newActiveTabId = activeTabId;
          if (activeTabId === tabId) {
            if (tabs.length > 1) {
              const newActiveTab =
                tabIndex > 0 ? tabs[tabIndex - 1] : tabs[tabIndex + 1];
              newActiveTabId = newActiveTab?.id || null;
            } else {
              newActiveTabId = null;
            }
          }

          set({
            tabs: newTabs,
            activeTabId: newActiveTabId,
          });
        },

        setActiveTabId: (tabId: string | null) => {
          set({ activeTabId: tabId });
        },

        reorderTabs: (fromIndex: number, toIndex: number) => {
          const { tabs } = get();
          const newTabs = [...tabs];
          const [movedTab] = newTabs.splice(fromIndex, 1);
          newTabs.splice(toIndex, 0, movedTab);
          set({ tabs: newTabs });
        },

        goToHome: () => {
          set({
            activeTabId: null,
          });
        },

        clearTabs: () => {
          set({
            tabs: [],
            activeTabId: null,
          });
        },
      }),
      {
        name: 'tabs-storage',
        storage: createJSONStorage(() => localStorage),
        // Exclude content from serialization since React nodes can't be serialized
        partialize: state => ({
          tabs: state.tabs.map(({ content, ...rest }) => rest),
          activeTabId: state.activeTabId,
        }),
      }
    ),
    { name: 'TabsStore' }
  )
);
