import { ArrowOutwardIcon } from '@/assets/icons';
import { BuildingIcon } from '@/assets/icons';
import SearchCard from '@/components/dashboard/search/search-card';
import { formatPhoneNumber } from '@glen-raven/shared';

export type CustomerCardItem = {
  id?: string | number;
  customerId?: string | number;
  companyName?: string;
  contactName?: string;
  email?: string;
  phone?: string;
  address?: string;
  [key: string]: any;
};

type Props = {
  item: CustomerCardItem;
  onClick?: (item: CustomerCardItem) => void;
};

const CustomerCard = ({ item, onClick }: Props) => {
  const handleClick = () => onClick?.(item);

  return (
    <SearchCard onClick={handleClick}>
      {/* Top Row: Company Name and Arrow (Company ID hidden) */}
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-base font-semibold text-[#333333] flex-1 min-w-0">
          {item.companyName || 'Unknown Company'}
        </h3>
        <button
          onClick={e => {
            e.stopPropagation();
            handleClick();
          }}
          className="text-gray-400 hover:text-orange-600 transition-colors shrink-0 pl-2 cursor-pointer"
          aria-label="View customer"
        >
          <ArrowOutwardIcon />
        </button>
      </div>

      {/* Bottom Row: Icon, Address/Email, Contact/Phone (no arrow) */}
      <div className="flex items-center gap-4">
        {/* Icon Column */}
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-100">
          <BuildingIcon />
        </div>

        {/* Address and Email Column – label and value on one line, truncate with ... if no space (text-xs like order card) */}
        <div className="flex-1 min-w-0 text-xs space-y-1">
          {item.address && (
            <div className="flex items-center min-w-0 gap-1 text-[#5C6288]">
              <span className="shrink-0 text-gray-500">Address: </span>
              <span
                className="font-semibold text-[#3F4560] truncate min-w-0"
                title={item.address}
              >
                {item.address}
              </span>
            </div>
          )}
          {item.email && (
            <div className="flex items-center min-w-0 gap-1 text-[#5C6288]">
              <span className="shrink-0 text-gray-500">Email: </span>
              <span
                className="font-semibold text-[#3F4560] truncate min-w-0"
                title={item.email}
              >
                {item.email}
              </span>
            </div>
          )}
        </div>

        {/* Contact Name and Phone Column – label and value on one line, truncate with ... if no space (text-xs like order card) */}
        <div className="flex-1 min-w-0 text-xs space-y-1">
          {item.contactName && (
            <div className="flex items-center min-w-0 gap-1 text-[#5C6288]">
              <span className="shrink-0 text-gray-500">Contact Name: </span>
              <span
                className="font-semibold text-[#3F4560] truncate min-w-0"
                title={item.contactName}
              >
                {item.contactName}
              </span>
            </div>
          )}
          {item.phone && (
            <div className="flex items-center min-w-0 gap-1 text-[#5C6288]">
              <span className="shrink-0 text-gray-500">Phone Number: </span>
              <span
                className="font-semibold text-[#3F4560] truncate min-w-0"
                title={formatPhoneNumber(item.phone)}
              >
                {formatPhoneNumber(item.phone)}
              </span>
            </div>
          )}
        </div>
      </div>
    </SearchCard>
  );
};
export default CustomerCard;
