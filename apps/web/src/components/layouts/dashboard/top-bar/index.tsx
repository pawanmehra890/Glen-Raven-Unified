import { cn } from '@/lib/utils';
import { XIcon } from '@/assets/icons';
import React, { useEffect, useRef, forwardRef } from 'react';
import { type ITab, useTabsStore } from '@glen-raven/shared';
import { useOrderDataStore } from '@glen-raven/shared/stores/order';

// Re-export ITab for backward compatibility
export type { ITab };

interface TabProps {
  tab: ITab;
  isActive: boolean;
  onSelect: () => void;
  onClose: (e: React.MouseEvent) => void;
  onDragStart: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onDragEnd: () => void;
  isDragging?: boolean;
}

const Tab = forwardRef<HTMLButtonElement, TabProps>(
  (
    {
      tab,
      isActive,
      onSelect,
      onClose,
      onDragStart,
      onDragOver,
      onDrop,
      onDragEnd,
      isDragging,
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        onClick={onSelect}
        draggable
        onDragStart={onDragStart}
        onDragOver={onDragOver}
        onDrop={onDrop}
        onDragEnd={onDragEnd}
        className={cn([
          'h-14 px-3 py-2.5 bg-white border-t-2 hover:bg-gray-50 hover:text-tertiary hover:border-tertiary flex flex-col justify-center items-start gap-1 transition-colors group whitespace-nowrap cursor-pointer',
          isActive
            ? 'border-tertiary text-tertiary bg-gray-50'
            : 'border-transparent text-gray-600',
          isDragging && 'opacity-50',
        ])}
        title={tab.title}
      >
        <div className="w-44 inline-flex justify-between items-center">
          <p className="justify-center text-gray-700 text-sm font-medium truncate flex-1">
            {tab.title}
          </p>

          <XIcon
            height={10}
            width={10}
            className="opacity-0 group-hover:opacity-100 transition-all"
            onClick={onClose}
          />
        </div>
      </button>
    );
  }
);

const TabBar = () => {
  const { tabs, activeTabId, setActiveTabId, closeTab, reorderTabs } =
    useTabsStore();
  const setCurrentOrderId = useOrderDataStore(s => s.setCurrentOrderId);
  const removeOrder = useOrderDataStore(s => s.removeOrder);
  const tabRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});
  const draggedIndexRef = useRef<number | null>(null);
  const [draggingTabId, setDraggingTabId] = React.useState<string | null>(null);

  const handleSelectTab = (tab: ITab) => {
    setActiveTabId(tab.id);
    const data = tab.data;
    if (data?.OrderNo) {
      setCurrentOrderId(data.OrderNo as string);
    }
  };

  const handleCloseTab = (tabId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const tab = tabs.find(t => t.id === tabId);
    const orderNo =
      (tab?.data?.OrderNo as string) ??
      (tabId.startsWith('draft-order-') ? tabId.replace(/^draft-order-/, '') : undefined);
    if (orderNo) {
      removeOrder(orderNo);
    }
    closeTab(tabId);
  };

  const handleDragStart = (index: number) => (e: React.DragEvent) => {
    draggedIndexRef.current = index;
    setDraggingTabId(tabs[index].id);
    e.dataTransfer.effectAllowed = 'move';

    // Make the tab active when starting to drag
    handleSelectTab(tabs[index]);
  };

  const handleDragOver = (index: number) => (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';

    if (draggedIndexRef.current !== null && draggedIndexRef.current !== index) {
      reorderTabs(draggedIndexRef.current, index);
      draggedIndexRef.current = index;
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDragEnd = () => {
    draggedIndexRef.current = null;
    setDraggingTabId(null);
  };

  useEffect(() => {
    if (activeTabId && tabRefs.current[activeTabId]) {
      tabRefs.current[activeTabId]?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  }, [activeTabId]);

  if (tabs.length === 0) return null;

  return (
    <div className="flex items-center gap-0.5 bg-white border-b border-slate-200 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
      {tabs.map((tab, index) => (
        <Tab
          key={tab.id}
          ref={el => {
            tabRefs.current[tab.id] = el;
          }}
          tab={tab}
          isActive={activeTabId === tab.id}
          onSelect={() => handleSelectTab(tab)}
          onClose={e => handleCloseTab(tab.id, e)}
          onDragStart={handleDragStart(index)}
          onDragOver={handleDragOver(index)}
          onDrop={handleDrop}
          onDragEnd={handleDragEnd}
          isDragging={tab.id === draggingTabId}
        />
      ))}
    </div>
  );
};

export default TabBar;
