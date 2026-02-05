import { cn } from '@/lib/utils';
import { useAuthStore } from '@glen-raven/shared';

interface StatusItem {
  id: string;
  name: string;
  status: 'active' | 'delayed';
  color: string;
  textColor: string;
}

const statusItems: StatusItem[] = [
  {
    id: 'oms',
    name: 'OMS',
    status: 'active',
    color: 'bg-green-700',
    textColor: 'text-green-400',
  },
  {
    id: 'ldap',
    name: 'LDAP',
    status: 'active',
    color: 'bg-green-700',
    textColor: 'text-green-400',
  },
  {
    id: 'wms',
    name: 'WMS',
    status: 'delayed',
    color: 'bg-blue-500',
    textColor: 'text-blue-600',
  },
  {
    id: 'oracle',
    name: 'ORACLE',
    status: 'active',
    color: 'bg-green-700',
    textColor: 'text-green-400',
  },
];

interface IStatusProps {
  variant?: 'horizontal' | 'vertical';
}

const Status: React.FC<IStatusProps> = ({ variant = 'vertical' }) => {
  const authUser = useAuthStore(state => state.user);

  if (authUser?.role !== 'it-team') {
    return null;
  }

  return (
    <div className="flex flex-col gap-2">
      {statusItems.map(item => (
        <div
          key={item.id}
          className={cn([
            'w-full h-20 p-2.5 bg-white rounded-xl border border-zinc-200 flex items-center gap-2.5',
            variant === 'horizontal' ? 'flex-row' : 'flex-col',
          ])}
        >
          <div
            className={`w-4 h-4 ${item.color} rounded-full border border-neutral-400/25 shrink-0`}
          />
          <div className="flex flex-col items-center">
            <div className="text-zinc-700 text-sm font-normal leading-5">
              {item.name}
            </div>
            <div
              className={`${item.textColor} text-[10px] font-normal leading-3`}
            >
              {item.status === 'active' ? 'Active' : 'Delayed'}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Status;
