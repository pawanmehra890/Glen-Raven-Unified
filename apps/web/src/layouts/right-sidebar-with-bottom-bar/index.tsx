import { cn } from '@/lib/utils';
import React from 'react';

interface RightSideBarWithBottomBarLayoutProps {
  children: React.ReactNode;
  rightSidebar: React.ReactNode;
  bottomBar: React.ReactNode;
  wrapperContainerClassName?: string; // Optional className for wrapper container
  mainContentContainerClassName?: string; // Optional className for main content container
}

const RightSideBarWithBottomBarLayout: React.FC<
  RightSideBarWithBottomBarLayoutProps
> = ({
  children,
  rightSidebar,
  bottomBar,
  wrapperContainerClassName,
  mainContentContainerClassName,
}) => {
  return (
    <div
      className={cn([
        'flex h-full min-w-0 flex-row',
        wrapperContainerClassName ?? '',
      ])}
    >
      {/* Left content area with bottom bar */}
      <div className="min-w-0 flex-1 flex flex-col overflow-hidden">
        {/* Main content - scrollable */}
        <div
          className={cn([
            'flex-1 overflow-y-auto p-6',
            mainContentContainerClassName ?? '',
          ])}
        >
          {children}
        </div>

        {/* Bottom bar */}
        <div className="sticky bottom-0 bg-background border-t border-border p-4 flex justify-end gap-3">
          {bottomBar}
        </div>
      </div>

      {/* Right sidebar - flex-shrink-0 so layout doesn't shift on load */}
      <div className="w-80 flex-shrink-0 bg-background border-l border-border p-6 overflow-y-auto">
        {rightSidebar}
      </div>
    </div>
  );
};

export default RightSideBarWithBottomBarLayout;
