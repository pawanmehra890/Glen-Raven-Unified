import React from 'react';

interface RightSideBarWithBottomBarLayoutProps {
  children: React.ReactNode;
  rightSidebar: React.ReactNode;
  bottomBar: React.ReactNode;
}

const RightSideBarWithBottomBarLayout: React.FC<
  RightSideBarWithBottomBarLayoutProps
> = ({ children, rightSidebar, bottomBar }) => {
  return (
    <div className="flex h-full">
      {/* Left content area with bottom bar */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Main content - scrollable */}
        <div className="flex-1 overflow-y-auto p-6">{children}</div>

        {/* Bottom bar */}
        <div className="sticky bottom-0 bg-background border-t border-border p-4 flex justify-end gap-3">
          {bottomBar}
        </div>
      </div>

      {/* Right sidebar */}
      <div className="w-80 bg-background border-l border-border p-6 overflow-y-auto">
        {rightSidebar}
      </div>
    </div>
  );
};

export default RightSideBarWithBottomBarLayout;
