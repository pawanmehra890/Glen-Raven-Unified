import React from 'react';
import { ListViewIcon } from '@/assets/icons';
import {
  RightSideDrawerCard,
  RightSideDrawerCardLabel,
  RightSideDrawerCardValue,
} from '@/components/dashboard/table/right-side-drawer';

export type CustomerDetailItem = {
  label: string;
  value: string;
};

export type CustomerDetailsCardProps = {
  title?: string;
  items: CustomerDetailItem[];
  icon?: React.ReactNode;
  iconBgColor?: string;
};

const CustomerDetailsCard: React.FC<CustomerDetailsCardProps> = ({
  title = 'Details',
  items,
  icon,
  iconBgColor = 'bg-[#532EF61A]',
}) => {
  const defaultIcon = <ListViewIcon width={15} height={15} color="#532EF6" />;

  return (
    <RightSideDrawerCard
      title={title}
      icon={icon ?? defaultIcon}
      iconBgColor={iconBgColor}
    >
      <div className="w-full flex flex-col gap-4">
        {items.map(detail => (
          <div className="w-full flex flex-col gap-1" key={detail.label}>
            <RightSideDrawerCardLabel>{detail.label}</RightSideDrawerCardLabel>
            <RightSideDrawerCardValue>{detail.value}</RightSideDrawerCardValue>
          </div>
        ))}
      </div>
    </RightSideDrawerCard>
  );
};

export default CustomerDetailsCard;
