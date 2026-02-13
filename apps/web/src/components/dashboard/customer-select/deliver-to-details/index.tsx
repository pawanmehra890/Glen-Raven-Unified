import { MapPinnedIcon, ChevronDownIcon } from '@/assets/icons';
import { cn } from '@/lib/utils';

export interface DeliverToDetailsData {
  address: string;
}

interface DeliverToDetailsProps {
  data: DeliverToDetailsData;
  onDropdownClick?: () => void;
  className?: string;
}

const DeliverToDetails = ({
  data,
  onDropdownClick,
  className,
}: DeliverToDetailsProps) => {
  return (
    <div className={cn('flex items-center gap-1 text-sm', className)}>
      <MapPinnedIcon className="shrink-0 w-5 h-5 text-foreground-default" />
      <span className="font-semibold text-[12px] text-[#3F3F46] shrink-0">
        Deliver To
      </span>
      <span className="text-[12px] flex-1 min-w-0 truncate text-subtle-foreground">
        {data.address}
      </span>
      <button
        type="button"
        onClick={onDropdownClick}
        className="shrink-0 p-0.5 rounded hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
        aria-label="Select delivery address"
      >
        {/* <ChevronDownIcon width={8} height={8} color="#6B7280" /> */}
      </button>
    </div>
  );
};

export default DeliverToDetails;
