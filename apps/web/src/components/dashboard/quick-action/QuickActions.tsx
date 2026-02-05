import { cn } from '@/lib/utils';
import type { ComponentType } from 'react';

interface QuickActionItem {
  name: string;
  icon: ComponentType<{
    color?: string;
    width?: number;
    height?: number;
    className?: string;
  }>;
  iconProps?: {
    color?: string;
    width?: number;
    height?: number;
    className?: string;
  };
  onClick?: () => void;
}

const QuickActions = ({
  items,
  listContainerClassNames,
}: {
  items: QuickActionItem[];
  listContainerClassNames?: string;
}) => {
  return (
    <>
      <h3 className="text-lg font-bold leading-7 text-grey-600 mb-4">
        Quick Actions
      </h3>

      <div
        className={cn([
          'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4',
          listContainerClassNames ?? '',
        ])}
      >
        {items.map((it, idx) => (
          <button
            key={idx}
            onClick={it.onClick}
            className="flex flex-col items-center justify-center gap-3 bg-white outline-1 -outline-offset-1 outline-slate-200 rounded-[32px] p-6 hover:shadow-md transition-shadow focus:outline-none h-36 cursor-pointer"
            aria-label={it.name}
          >
            <div className="bg-blue-50 text-tertiary rounded-lg p-3 flex items-center justify-center w-12 h-12">
              <it.icon {...(it.iconProps ?? {})} />
            </div>
            <div className="text-sm font-medium text-gray-800">{it.name}</div>
          </button>
        ))}
      </div>
    </>
  );
};
export default QuickActions;
