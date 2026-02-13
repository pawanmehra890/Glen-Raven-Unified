import { create } from 'zustand';
import { persist, createJSONStorage, devtools } from 'zustand/middleware';
import { useTabsStore, type BreadcrumbItem } from './tabs.store';

export type { BreadcrumbItem };

interface BreadcrumbState {
  trail: BreadcrumbItem[];
  setBreadcrumb: (trail: BreadcrumbItem[]) => void;
  pushBreadcrumb: (item: BreadcrumbItem) => void;
  /** Navigate to item at index, truncate trail, and switch tab/home. Callback can update tab content when contentKey is set. */
  navigateTo: (
    index: number,
    onUpdateContent?: (item: BreadcrumbItem, newTrail: BreadcrumbItem[]) => void
  ) => void;
  resetToHome: () => void;
}

const HOME_ITEM: BreadcrumbItem = { label: '', tabId: null };

export const useBreadcrumbStore = create<BreadcrumbState>()(
  devtools(
    persist(
      (set, get) => ({
        trail: [HOME_ITEM],

        setBreadcrumb: (trail: BreadcrumbItem[]) => {
          set({ trail: trail.length > 0 ? trail : [HOME_ITEM] });
        },

        pushBreadcrumb: (item: BreadcrumbItem) => {
          const { trail } = get();
          set({ trail: [...trail, item] });
        },

        navigateTo: (
          index: number,
          onUpdateContent?: (
            item: BreadcrumbItem,
            newTrail: BreadcrumbItem[]
          ) => void
        ) => {
          const { trail } = get();
          if (index < 0 || index >= trail.length) return;
          const item = trail[index];
          const newTrail = trail.slice(0, index + 1);
          set({ trail: newTrail });

          if (onUpdateContent) onUpdateContent(item, newTrail);

          const tabsStore = useTabsStore.getState();
          if (item.tabId === null) {
            // Home breadcrumb clicked: just go to Home view,
            // but KEEP existing tabs so user doesn't lose work.
            tabsStore.goToHome();
          } else if (item.tabId) {
            tabsStore.setActiveTabId(item.tabId);
          }
        },
        resetToHome: () => {
          set({ trail: [HOME_ITEM] });
        },
      }),
      {
        name: 'breadcrumb-storage',
        storage: createJSONStorage(() => localStorage),
      }
    ),
    { name: 'BreadcrumbStore' }
  )
);
