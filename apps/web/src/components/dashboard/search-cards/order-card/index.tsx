// import orderIcon from "@/assets/icons/orders-tertiary.svg";
// import arrowIcon from "@/assets/icons/arrow-up-right.svg";
import { ArrowOutwardIcon, CartIcon } from '@/assets/icons';
import SearchCard from '@/components/dashboard/search/search-card';
import { formatDate, formatPhoneNumber } from '@glen-raven/shared';

export type OrderCardItem = {
  orderNo?: string | number;
  createdTimestamp?: number;
  customerId?: string | null;
  companyName?: string;
  customerEmailId?: string;
  customerPhoneNo?: string;
  customer?: { customerId?: string | null };
  [key: string]: any;
};

type Props = {
  item: OrderCardItem;
  onClick?: (item: OrderCardItem) => void;
  searchQuery?: string;
};

const OrderCard = ({ item, onClick, searchQuery = '' }: Props) => {
  const handleClick = () => onClick?.(item);

  const orderNum = item.orderNo?.toString() ?? '';
  const displayDate =
    item.createdTimestamp != null
      ? formatDate(item.createdTimestamp ?? '', {
          format: 'd MMM, yyyy',
          fallback: '',
        }) || null
      : null;
  const displayEmail = item.customerEmailId ?? '';
  const displayPhone = item.customerPhoneNo ?? '';
  const displayCustomerId = item.customer?.customerId ?? '';
  const displayCompanyName = item.companyName ?? '';
  const displayContactName =
    [item.customerFirstName, item.customerLastName]
      .filter(Boolean)
      .join(' ')
      .trim() || '';

  const renderValue = (value: string, formatter?: (s: string) => string) => {
    const text = value ? (formatter ? formatter(value) : value) : '—';
    return (
      <span
        className="font-semibold text-[#3F4560] truncate min-w-0"
        title={typeof text === 'string' ? text : undefined}
      >
        {text}
      </span>
    );
  };

  const renderOrderNumber = () => {
    if (!searchQuery || !orderNum.includes(searchQuery)) {
      return <span className="text-tertiary">{orderNum || '—'}</span>;
    }
    const index = orderNum.indexOf(searchQuery);
    const before = orderNum.substring(0, index);
    const match = orderNum.substring(index, index + searchQuery.length);
    const after = orderNum.substring(index + searchQuery.length);
    return (
      <>
        <span className="text-[#757575]">{before}</span>
        <span className="text-tertiary">{match}</span>
        <span className="text-[#757575]">{after}</span>
      </>
    );
  };

  return (
    <SearchCard onClick={handleClick}>
      {/* Top Row: Icon + Order ID + number, Arrow */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50">
            <CartIcon width={20} height={20} color="#036FED" />
          </div>
          <div className="text-base font-semibold text-[#333333] min-w-0 truncate">
            Order ID: {renderOrderNumber()}
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-sm text-gray-500 shrink-0">
            {displayDate ?? '—'}
          </span>
          <button
            onClick={e => {
              e.stopPropagation();
              handleClick();
            }}
            className="text-gray-400 hover:text-tertiary transition-colors shrink-0 pl-2 cursor-pointer"
            aria-label="View order"
          >
            <ArrowOutwardIcon />
          </button>
        </div>
      </div>

      {/* Bottom Row: Two Column Grid (no arrow) – label and value on one line, truncate with ... if no space */}
      <div className="flex items-center gap-4">
        <div className="grid grid-cols-2 gap-6 text-xs flex-1 min-w-0">
          {/* Left Column */}
          <div className="space-y-1 min-w-0">
            <div className="flex items-center min-w-0 gap-1 text-[#5C6288]">
              <span className="shrink-0 text-gray-500">Customer ID :</span>
              {renderValue(String(displayCustomerId))}
            </div>
            <div className="flex items-center min-w-0 gap-1 text-[#5C6288]">
              <span className="shrink-0 text-gray-500">Company Name :</span>
              {renderValue(displayCompanyName)}
            </div>
            <div className="flex items-center min-w-0 gap-1 text-[#5C6288]">
              <span className="shrink-0 text-gray-500">Phone Number :</span>
              {renderValue(displayPhone ?? '', formatPhoneNumber)}
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-1 min-w-0">
            <div className="flex items-center min-w-0 gap-1 text-[#5C6288]">
              <span className="shrink-0 text-gray-500">Contact Name :</span>
              {renderValue(displayContactName)}
            </div>
            <div className="flex items-center min-w-0 gap-1 text-[#5C6288]">
              <span className="shrink-0 text-gray-500">Customer Email :</span>
              {renderValue(displayEmail ?? '')}
            </div>
          </div>
        </div>
      </div>
    </SearchCard>
  );
};
export default OrderCard;
