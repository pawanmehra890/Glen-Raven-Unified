import * as IconComponents from '@/assets/icons';

const iconList = [
  { name: 'ArrowDown', Component: IconComponents.ArrowDownIcon },
  { name: 'ArrowDownMini', Component: IconComponents.ArrowDownMiniIcon },
  { name: 'ArrowOutward', Component: IconComponents.ArrowOutwardIcon },
  { name: 'BoxSearch', Component: IconComponents.BoxSearchIcon },
  { name: 'Building', Component: IconComponents.BuildingIcon },
  { name: 'Cart', Component: IconComponents.CartIcon },
  { name: 'CartPlus', Component: IconComponents.CartPlusIcon },
  { name: 'Check', Component: IconComponents.CheckIcon },
  { name: 'ChevronDown', Component: IconComponents.ChevronDownIcon },
  { name: 'ChevronLeft', Component: IconComponents.ChevronLeftIcon },
  { name: 'ChevronRight', Component: IconComponents.ChevronRightIcon },
  { name: 'ChevronUp', Component: IconComponents.ChevronUpIcon },
  { name: 'CreditCard', Component: IconComponents.CreditCardIcon },
  { name: 'Cross', Component: IconComponents.CrossIcon },
  { name: 'Dashboard', Component: IconComponents.DashboardIcon },
  { name: 'DeliveryReturn', Component: IconComponents.DeliveryReturnIcon },
  { name: 'DeliveryTruck', Component: IconComponents.DeliveryTruckIcon },
  { name: 'Discount', Component: IconComponents.DiscountIcon },
  { name: 'Dollar', Component: IconComponents.DollarIcon },
  { name: 'DollarFile', Component: IconComponents.DollarFileIcon },
  { name: 'Grid', Component: IconComponents.GridIcon },
  { name: 'Invoice', Component: IconComponents.InvoiceIcon },
  { name: 'Landmark', Component: IconComponents.LandmarkIcon },
  { name: 'ListGrid', Component: IconComponents.ListGridIcon },
  { name: 'Lock', Component: IconComponents.LockIcon },
  { name: 'Mail', Component: IconComponents.MailIcon },
  { name: 'MapPinned', Component: IconComponents.MapPinnedIcon },
  { name: 'MultiBox', Component: IconComponents.MultiBoxIcon },
  { name: 'MultipleTickBox', Component: IconComponents.MultipleTickBoxIcon },
  { name: 'OrderDocument', Component: IconComponents.OrderDocumentIcon },
  { name: 'Outbound', Component: IconComponents.OutboundIcon },
  { name: 'PaperPlane', Component: IconComponents.PaperPlaneIcon },
  { name: 'Pencil', Component: IconComponents.PencilIcon },
  { name: 'Pipeline', Component: IconComponents.PipelineIcon },
  { name: 'Plus', Component: IconComponents.PlusIcon },
  { name: 'Refresh', Component: IconComponents.RefreshIcon },
  { name: 'Search', Component: IconComponents.SearchIcon },
  { name: 'Settings', Component: IconComponents.SettingsIcon },
  { name: 'Trash', Component: IconComponents.TrashIcon },
  { name: 'Trash2', Component: IconComponents.Trash2Icon },
  { name: 'Truck', Component: IconComponents.TruckIcon },
  { name: 'Truck2', Component: IconComponents.Truck2Icon },
  { name: 'Unlock', Component: IconComponents.UnlockIcon },
  { name: 'UploadArrow', Component: IconComponents.UploadArrowIcon },
  { name: 'User', Component: IconComponents.UserIcon },
  { name: 'UserPlus', Component: IconComponents.UserPlusIcon },
  { name: 'UserRound', Component: IconComponents.UserRoundBoxIcon },
  { name: 'UserSearch', Component: IconComponents.UserSearchIcon },
  { name: 'Wallet', Component: IconComponents.WalletIcon },
  { name: 'Warehouse', Component: IconComponents.WarehouseIcon },
  { name: 'X', Component: IconComponents.XIcon },
];

const Icons = () => {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Icons Gallery</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-6">
        {iconList.map(({ name, Component }) => (
          <div
            key={name}
            className="flex flex-col items-center justify-center p-4 border rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="w-12 h-12 flex items-center justify-center mb-2">
              <Component className="w-8 h-8" />
            </div>
            <span className="text-xs text-center text-gray-600">
              {name}Icon
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Icons;
