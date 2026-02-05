import React from 'react';
import noOrderFoundImage from '@/assets/images/no-order-found.png';

export type EmptyStateCardProps = {
  /** Card title e.g. "Recent Customers", "Recent Orders" */
  title: string;
  /** Bold primary message e.g. "No Data" */
  primaryMessage?: string;
  /** Lighter secondary message e.g. "There is no data to show you right now" */
  secondaryMessage?: string;
  /** Optional image for empty state (default: no-order-found illustration) */
  imageSrc?: string;
  /** Optional class for the card container */
  className?: string;
};

const EmptyStateCard: React.FC<EmptyStateCardProps> = ({
  title,
  primaryMessage = 'No Data',
  secondaryMessage = 'There is no data to show you right now',
  imageSrc = noOrderFoundImage,
  className = '',
}) => {
  return (
    <div
      className={`flex flex-col rounded-[32px] bg-white p-6 shadow-sm border border-[#F4F4F5]/100 h-[337px] ${className}`}
    >
      <h3 className="text-[18px] font-bold text-foreground-default mb-6">
        {title}
      </h3>
      <div className="flex flex-1 flex-col items-center justify-center gap-4 min-h-[180px]">
        <div className="flex shrink-0 items-center justify-center w-[120px] h-[100px]">
          <img
            src={imageSrc}
            alt=""
            className="max-w-full max-h-full object-contain"
          />
        </div>
        <div className="flex flex-col items-center justify-center gap-1 text-center">
          <p className="text-muted-text text-[10px] font-semibold text-foreground-default">
            {primaryMessage}
          </p>
          <p className="text-[7px] text-muted-text max-w-[240px]">
            {secondaryMessage}
          </p>
        </div>
      </div>
    </div>
  );
};

export default EmptyStateCard;
