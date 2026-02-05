import { CreditCardIcon, EllipsisIcon } from '@/assets/icons';
import { cn } from '@/lib/utils';

export type PaymentDetailsProps = {
  title?: string;
  label?: string;
  value: string;
  className?: string;
};

const PaymentDetails: React.FC<PaymentDetailsProps> = ({
  title = 'Payment Details',
  label = 'Payment Terms',
  value,
  className,
}) => {
  return (
    <div className={cn('bg-white rounded-lg p-4  shadow-sm', className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#002D721A] flex items-center justify-center">
            <CreditCardIcon color="#002D72" width={15} height={15} />
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
          </div>
        </div>
        <EllipsisIcon color="#424242" width={13} height={13} />
      </div>

      <div className="mt-[6px] pl-[10px]">
        <p className="text-[12px] text-[#71717A]">{label}</p>
        <p className="text-[12px] font-semibold text-gray-900 mt-[2.5px]">
          {value}
        </p>
      </div>
    </div>
  );
};

export default PaymentDetails;
