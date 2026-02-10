import {
  useBreadcrumbStore,
  useTabsStore,
  type BreadcrumbItem,
} from '@glen-raven/shared';
import { getTabContent } from '@/utils/tabContentMap';
import { cn } from '@/lib/utils';

const Breadcrumb = () => {
  const { trail, navigateTo } = useBreadcrumbStore();
  const updateTabContent = useTabsStore(s => s.updateTabContent);
  const activeTabId = useTabsStore(s => s.activeTabId);

  const handleNavigate = (index: number) => {
    navigateTo(index, (item: BreadcrumbItem, newTrail: BreadcrumbItem[]) => {
      if (item.contentKey && item.tabId) {
        const content = getTabContent(item.contentKey);
        if (content) {
          updateTabContent(item.tabId, content, item.label, newTrail);
        }
      }
    });
  };

  console.log(trail);
  // On initial Home view (no tabs), don't show breadcrumb bar at all
  if (activeTabId === null) return null;
  if (!trail || trail.length === 0) return null;

  return (
    <nav
      aria-label="Breadcrumb"
      className="flex items-center gap-1.5 text-sm text-[#6B7280] px-4 py-2 bg-white"
    >
      {trail.map((item, index) => (
        <span
          key={`${item.label}-${index}`}
          className="flex items-center gap-1.5"
        >
          {index > 0 && (
            <span className="text-[#D1D5DB] select-none" aria-hidden>
              &gt;
            </span>
          )}
          <button
            type="button"
            onClick={() => handleNavigate(index)}
            className={cn(
              'hover:text-[#111827] hover:underline font-medium transition-colors',
              index === trail.length - 1
                ? 'text-[#111827] cursor-default no-underline'
                : 'text-[#6B7280] cursor-pointer'
            )}
          >
            {item.label}
          </button>
        </span>
      ))}
    </nav>
  );
};

export default Breadcrumb;
