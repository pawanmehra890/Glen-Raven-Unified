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
  { name: 'Check2', Component: IconComponents.CheckIcon2 },
  { name: 'ChevronDown', Component: IconComponents.ChevronDownIcon },
  { name: 'ChevronLeft', Component: IconComponents.ChevronLeftIcon },
  { name: 'ChevronRight', Component: IconComponents.ChevronRightIcon },
  { name: 'ChevronUp', Component: IconComponents.ChevronUpIcon },
  { name: 'CreditCard', Component: IconComponents.CreditCardIcon },
  { name: 'Cross', Component: IconComponents.CrossIcon },
  { name: 'Dashboard', Component: IconComponents.DashboardIcon },
  { name: 'DeliverTruck2', Component: IconComponents.DeliverTruckIcon2 },
  { name: 'DeliveryReturn', Component: IconComponents.DeliveryReturnIcon },
  { name: 'DeliveryTruck', Component: IconComponents.DeliveryTruckIcon },
  { name: 'Discount', Component: IconComponents.DiscountIcon },
  { name: 'Dollar', Component: IconComponents.DollarIcon },
  { name: 'DollarFile', Component: IconComponents.DollarFileIcon },
  { name: 'Grid', Component: IconComponents.GridIcon },
  { name: 'GridCheck', Component: IconComponents.GridCheckIcon },
  { name: 'Invoice', Component: IconComponents.InvoiceIcon },
  { name: 'Landmark', Component: IconComponents.LandmarkIcon },
  { name: 'ListGrid', Component: IconComponents.ListGridIcon },
  { name: 'ListView', Component: IconComponents.ListViewIcon },
  { name: 'Lock', Component: IconComponents.LockIcon },
  { name: 'Logout', Component: IconComponents.LogoutIcon },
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
  {
    name: 'StepperCurrentStatus',
    Component: IconComponents.StepperCurrentStatusIcon,
  },
  { name: 'Tag', Component: IconComponents.TagIcon },
  { name: 'Trash', Component: IconComponents.TrashIcon },
  { name: 'Trash2', Component: IconComponents.Trash2Icon },
  { name: 'Truck', Component: IconComponents.TruckIcon },
  { name: 'Truck2', Component: IconComponents.Truck2Icon },
  { name: 'Unlock', Component: IconComponents.UnlockIcon },
  { name: 'UploadArrow', Component: IconComponents.UploadArrowIcon },
  { name: 'User', Component: IconComponents.UserIcon },
  { name: 'UserCalendar', Component: IconComponents.UserCalendarIcon },
  { name: 'UserPlus', Component: IconComponents.UserPlusIcon },
  { name: 'UserProfile2', Component: IconComponents.UserProfileIcon2 },
  { name: 'UserRound', Component: IconComponents.UserRoundBoxIcon },
  { name: 'UserSearch', Component: IconComponents.UserSearchIcon },
  { name: 'Wallet', Component: IconComponents.WalletIcon },
  { name: 'Warehouse', Component: IconComponents.WarehouseIcon },
  { name: 'X', Component: IconComponents.XIcon },
  { name: 'Box', Component: IconComponents.BoxIcon },
  { name: 'File', Component: IconComponents.FileIcon },
  { name: 'FileSearch', Component: IconComponents.FileSearchIcon },
  { name: 'PersonWalking', Component: IconComponents.PersonWalkingIcon },
  { name: 'PaperWithPencil', Component: IconComponents.PaperWithPencilIcon },
  { name: 'PlusInBox', Component: IconComponents.PlusInBoxIcon },
  { name: 'DollarInHome', Component: IconComponents.DollarInHomeIcon },
  {
    name: 'CircleThreeDivision',
    Component: IconComponents.CircleThreeDivisionIcon,
  },
  {
    name: 'TwoUser',
    Component: IconComponents.TwoUserIcon,
  },
  {
    name: 'TriangleWithExclamationMark',
    Component: IconComponents.TriangleWithExclamationMarkIcon,
  },
  {
    name: 'PaperWithTick',
    Component: IconComponents.PaperWithTickIcon,
  },
  {
    name: 'CircleWithExclamationMark',
    Component: IconComponents.CircleWithExclamationMarkIcon,
  },
  {
    name: 'UserSetting',
    Component: IconComponents.UserSettingIcon,
  },
  {
    name: 'LeftRightArrow',
    Component: IconComponents.LeftRightArrowIcon,
  },
  {
    name: 'PlusInsideCircle',
    Component: IconComponents.PlusInsideCircleIcon,
  },
  {
    name: 'TickLoop',
    Component: IconComponents.TickLoopIcon,
  },
  {
    name: 'Calculator',
    Component: IconComponents.CalculatorIcon,
  },
  {
    name: 'LeftRightArrowOverlaps',
    Component: IconComponents.LeftRightArrowOverlapsIcon,
  },
  {
    name: 'TwoUserChat',
    Component: IconComponents.TwoUserChatIcon,
  },
  {
    name: 'DbBox',
    Component: IconComponents.DbBoxIcon,
  },
  {
    name: 'PaperOnPad',
    Component: IconComponents.PaperOnPadIcon,
  },
  {
    name: 'Eye',
    Component: IconComponents.EyeIcon,
  },
  {
    name: 'DeviceUpdate',
    Component: IconComponents.DeviceUpdateIcon,
  },
  {
    name: 'Export',
    Component: IconComponents.ExportIcon,
  },
  {
    name: 'TickInsideCircle',
    Component: IconComponents.TickInsideCircleIcon,
  },
];

import { Logger } from '@glen-raven/shared';
import { useEffect } from 'react';

const Icons = () => {
  useEffect(() => {
    Logger.info('Icons', 'Manual page: Icons Gallery page mounted');
    // Should automatically pick up /dashboard/icons as the page name
    Logger.debug('Icons', 'Auto page: This should show the route');
  }, []);

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">
          Icons Gallery ({iconList.length})
        </h1>
        <div className="text-gray-500 font-medium">
          Standardization Testing Page
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-6">
        {iconList.map(({ name, Component }, index) => (
          <div
            key={name}
            className="flex flex-col items-center justify-center p-4 border rounded-lg hover:bg-gray-50 transition-all hover:shadow-md relative group"
          >
            <div className="absolute top-2 left-2 text-[10px] text-gray-400 font-mono">
              {String(index + 1).padStart(2, '0')}
            </div>
            <div className="w-12 h-12 flex items-center justify-center mb-2">
              <Component
                className="w-8 h-8 text-indigo-600 transition-transform group-hover:scale-110"
                color="currentColor"
              />
            </div>
            <span className="text-[11px] font-medium text-center text-gray-700 break-words w-full">
              {name}Icon
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Icons;
