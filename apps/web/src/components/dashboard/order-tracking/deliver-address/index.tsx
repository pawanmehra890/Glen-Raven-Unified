import React from 'react';
import type { ComponentType } from 'react';
import type { SvgIconProps } from '@glen-raven/shared/types';
import { cn } from '@/lib/utils';

export interface DeliveryAddress {
  line1: string;
  area?: string;
  city: string;
  state?: string;
  country?: string;
  postalCode?: string;
  icon: ComponentType<SvgIconProps>;
  iconColor?: string;
}

interface DeliverAddressProps {
  address: DeliveryAddress;
  className?: string;
}

const DeliverAddress: React.FC<DeliverAddressProps> = ({
  address,
  className,
}) => {
  const formattedAddress = [
    address.line1,
    address.area,
    address.city,
    address.state,
    address.country,
    address.postalCode,
  ]
    .filter(Boolean)
    .join(', ');

  return (
    <div className={cn('bg-white p-4 rounded-lg', className)}>
      <div className="flex items-center gap-3">
        {/* Icon */}
        <div className="w-[28px] h-[28px] rounded-full bg-[#E6F1FD] flex items-center justify-center">
          <address.icon
            color={address.iconColor ?? '#4F6BED'}
            width={16}
            height={16}
          />
        </div>

        {/* Text Content */}
        <div className="flex flex-col gap-[8px]">
          <span className="text-sm font-semibold text-gray-800">
            Deliver To
          </span>
          <span className="text-sm text-gray-500">{formattedAddress}</span>
        </div>
      </div>
    </div>
  );
};

export default DeliverAddress;
