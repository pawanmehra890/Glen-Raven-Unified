import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { OrderHeader } from '@/components/dashboard/order-tracking';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import RightSideBarWithBottomBarLayout from '@/layouts/right-sidebar-with-bottom-bar';
import { Pencil } from 'lucide-react';
import { useState } from 'react';
import { useTabsStore } from '@glen-raven/shared';
import { getTabContent } from '@/utils/tabContentMap';

type ContactDetailsSection = {
  title: string;
  details: { label: string; value: string }[];
};

// Same details data for Contact Details and Order Notes – change per order later
const contactDetailsData: ContactDetailsSection = {
  title: 'Details',
  details: [
    { label: 'Email ID', value: 'Ashisharma@gmail.com' },
    { label: 'Contact No', value: '+266-236-214' },
    { label: 'Billing Address', value: '123 high street road, New York' },
    { label: 'Customer Since', value: '10-10-2022' },
  ],
};

// Customer notes: note content as value, date as label; "+ Add More" action
const customerNotesData = [
  {
    label:
      'Customer prefers email communication for all order updates. Avoid calling during working hours (9 AM–6 PM).',
    value: '12-10-2024',
  },
  {
    label:
      'Customer prefers email communication for all order updates. Avoid calling during working hours (9 AM–6 PM).',
    value: '12-10-2024',
  },
  {
    label: '+ Add More',
    value: '',
    onClick: () => console.log('Add note'),
  },
];

const orderData = {
  customerName: 'Anya Sharma',
  customerTags: [
    { label: 'Trivantage +', variant: 'trivant' as const },
    { label: 'Active', variant: 'active' as const },
  ],
  paymentTerms: 'Net 30',
  orderNumber: '4445636',
  poNumber: '#315156465',
  orderStatus: 'confirmed',
  orderDate: new Date('2024-05-28T10:30:00'),
  contactDetails: contactDetailsData.details,
  customerNotes: customerNotesData,
  orderNotes: contactDetailsData.details,
};

type RollData = {
  rollId: string;
  rollLength: string;
  allocateLength: string;
  status: string;
  eta: string;
  allocate: boolean;
};

type SelectedRoll = RollData & {
  nodeName: string;
};

type RollAllocationTableProps = {
  data: RollData[];
  nodeName: string;
  onAllocateChange: (
    rollId: string,
    checked: boolean,
    nodeName: string
  ) => void;
};

type AccordionNode = {
  id: string;
  name: string;
  rolls: RollData[];
};

type AllocationProps = {
  nodes: AccordionNode[];
};

type RightSideBarContentProps = {
  selectedRolls: SelectedRoll[];
};

const mockRollData: RollData[] = [
  {
    rollId: 'RCN-74512',
    rollLength: '50 Yd',
    allocateLength: '50 Yd',
    status: 'In Stock',
    eta: '4 Days',
    allocate: true,
  },
  {
    rollId: 'RCN-74513',
    rollLength: '50 Yd',
    allocateLength: '50 Yd',
    status: 'In Stock',
    eta: '4 Days',
    allocate: false,
  },
  {
    rollId: 'RCN-74514',
    rollLength: '50 Yd',
    allocateLength: '50 Yd',
    status: 'In Stock',
    eta: '4 Days',
    allocate: false,
  },
  {
    rollId: 'RCN-74515',
    rollLength: '50 Yd',
    allocateLength: '50 Yd',
    status: 'In Stock',
    eta: '4 Days',
    allocate: false,
  },
  {
    rollId: 'RCN-74516',
    rollLength: '50 Yd',
    allocateLength: '50 Yd',
    status: 'In Stock',
    eta: '4 Days',
    allocate: false,
  },
];

const mockRollData2: RollData[] = [
  {
    rollId: 'RCN-84201',
    rollLength: '75 Yd',
    allocateLength: '75 Yd',
    status: 'In Stock',
    eta: '2 Days',
    allocate: false,
  },
  {
    rollId: 'RCN-84202',
    rollLength: '60 Yd',
    allocateLength: '60 Yd',
    status: 'In Stock',
    eta: '3 Days',
    allocate: false,
  },
  {
    rollId: 'RCN-84203',
    rollLength: '45 Yd',
    allocateLength: '45 Yd',
    status: 'In Stock',
    eta: '2 Days',
    allocate: false,
  },
  {
    rollId: 'RCN-84204',
    rollLength: '80 Yd',
    allocateLength: '80 Yd',
    status: 'In Stock',
    eta: '5 Days',
    allocate: false,
  },
  {
    rollId: 'RCN-84205',
    rollLength: '55 Yd',
    allocateLength: '55 Yd',
    status: 'In Stock',
    eta: '3 Days',
    allocate: false,
  },
];

const RollAllocationTable = ({
  data,
  nodeName,
  onAllocateChange,
}: RollAllocationTableProps) => {
  const [editingRowId, setEditingRowId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState<string>('');

  const handleEditClick = (rollId: string, currentValue: string) => {
    setEditingRowId(rollId);
    setEditValue(currentValue);
  };

  const handleSave = () => {
    // Here you can add logic to save the edited value
    setEditingRowId(null);
  };

  const handleCancel = () => {
    setEditingRowId(null);
    setEditValue('');
  };

  return (
    <table className="w-full">
      <thead>
        <tr className="border-b border-zinc-100">
          <th className="px-3 py-2 text-left text-zinc-500 text-xs font-normal">
            Roll ID
          </th>
          <th className="px-3 py-2 text-center text-zinc-500 text-xs font-normal">
            Roll Length
          </th>
          <th className="px-3 py-2 text-center text-zinc-500 text-xs font-normal">
            Allocate Length
          </th>
          <th className="px-3 py-2 text-center text-zinc-500 text-xs font-normal">
            Status
          </th>
          <th className="px-3 py-2 text-center text-zinc-500 text-xs font-normal">
            ETA
          </th>
          <th className="px-3 py-2 text-center text-zinc-500 text-xs font-normal">
            Allocate
          </th>
          <th className="px-3 py-2 text-center text-zinc-500 text-xs font-normal">
            Action
          </th>
        </tr>
      </thead>
      <tbody>
        {data.map((row, index) => (
          <tr
            key={row.rollId}
            className={
              index !== data.length - 1 ? 'border-b border-gray-100' : ''
            }
          >
            <td className="px-3 py-2.5 text-gray-900 text-sm">{row.rollId}</td>
            <td className="px-3 py-2.5 text-gray-900 text-sm text-center">
              {row.rollLength}
            </td>
            <td className="px-3 py-2.5 text-gray-900 text-sm text-center">
              {editingRowId === row.rollId ? (
                <div className="flex items-center justify-center gap-2">
                  <input
                    type="text"
                    value={editValue}
                    onChange={e => setEditValue(e.target.value)}
                    className="w-20 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    autoFocus
                  />
                  <button
                    onClick={handleSave}
                    className="text-green-600 hover:text-green-800 text-xs font-medium"
                  >
                    Save
                  </button>
                  <button
                    onClick={handleCancel}
                    className="text-gray-600 hover:text-gray-800 text-xs font-medium"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                row.allocateLength
              )}
            </td>
            <td className="px-3 py-2.5 text-center">
              <span className="inline-block px-1 py-0.5 bg-green-800 text-white text-xs font-semibold rounded-sm">
                {row.status}
              </span>
            </td>
            <td className="px-3 py-2.5 text-gray-900 text-sm text-center">
              {row.eta}
            </td>
            <td className="px-3 py-2.5 text-center">
              <div className="flex justify-center">
                <Checkbox
                  checked={row.allocate}
                  onCheckedChange={checked =>
                    onAllocateChange(row.rollId, checked === true, nodeName)
                  }
                />
              </div>
            </td>
            <td className="px-3 py-2.5 text-center">
              <div className="flex justify-center">
                <button
                  onClick={() =>
                    handleEditClick(row.rollId, row.allocateLength)
                  }
                  className="w-6 h-6 bg-zinc-800/10 rounded-sm flex items-center justify-center hover:bg-zinc-800/20 transition-colors"
                >
                  <Pencil className="w-3 h-3 text-zinc-800" />
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

const Allocation = ({ nodes: initialNodes }: AllocationProps) => {
  const { activeTabId, updateTabContent } = useTabsStore();

  const goBackToCart = () => {
    if (activeTabId) {
      const previousContent = getTabContent('cart-in-products');
      if (previousContent) updateTabContent(activeTabId, previousContent);
    }
  };

  const [activeAccordion, setActiveAccordion] = useState<string>(
    initialNodes.length > 0 ? initialNodes[0].id : ''
  );
  const [nodes, setNodes] = useState<AccordionNode[]>(initialNodes);
  const [selectedRolls, setSelectedRolls] = useState<SelectedRoll[]>(
    initialNodes.flatMap(node =>
      node.rolls
        .filter(roll => roll.allocate)
        .map(roll => ({ ...roll, nodeName: node.name }))
    )
  );

  const handleAllocateChange = (
    rollId: string,
    checked: boolean,
    nodeName: string
  ) => {
    // Update nodes state
    setNodes(prevNodes =>
      prevNodes.map(node =>
        node.name === nodeName
          ? {
              ...node,
              rolls: node.rolls.map(roll =>
                roll.rollId === rollId ? { ...roll, allocate: checked } : roll
              ),
            }
          : node
      )
    );

    // Update selected rolls
    setSelectedRolls(prev => {
      if (checked) {
        const node = nodes.find(n => n.name === nodeName);
        const roll = node?.rolls.find(r => r.rollId === rollId);
        if (roll && !prev.some(r => r.rollId === rollId)) {
          return [...prev, { ...roll, allocate: checked, nodeName }];
        }
      } else {
        return prev.filter(r => r.rollId !== rollId);
      }
      return prev;
    });
  };

  return (
    <>
      <OrderHeader
          customerName={orderData.customerName}
          customerTags={orderData.customerTags}
          poNumber={orderData.poNumber}
          paymentTerms={orderData.paymentTerms}
          contactDetails={orderData.contactDetails}
          customerNotes={orderData.customerNotes}
          orderNumber={orderData.orderNumber}
          orderStatus={orderData.orderStatus as any}
          orderDate={orderData.orderDate}
          orderNotes={orderData.orderNotes}
        />
      <RightSideBarWithBottomBarLayout
        rightSidebar={<RightSideBarContent selectedRolls={selectedRolls} />}
        bottomBar={
          <>
            <Button variant={'outline'} onClick={goBackToCart}>
              Cancel
            </Button>
            <Button variant={'tertiary'} onClick={goBackToCart}>
              Confirm Allocation
            </Button>
          </>
        }
      >
        <div className="bg-background p-6 rounded-lg shadow-sm space-y-4">
          <div className="space-y-1">
            <p className="text-neutral-800 text-md font-semibold">
              Node &amp; Roll Selection
            </p>
            <p className="text-gray-500 text-sm font-normal">
              Select exact node and roll(s) manually.
            </p>
          </div>

          <Accordion
            type="single"
            collapsible
            value={activeAccordion}
            onValueChange={setActiveAccordion}
            className="space-y-4"
          >
            {nodes.map(node => (
              <AccordionItem
                key={node.id}
                value={node.id}
                className="border border-zinc-100 rounded-lg"
              >
                <AccordionTrigger className="bg-zinc-100 px-4 rounded-lg hover:no-underline">
                  <div className="flex-1 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {activeAccordion === node.id ? (
                        <div className="w-5 h-5 bg-blue-900 border border-blue-900 rounded-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full" />
                        </div>
                      ) : (
                        <div className="w-5 h-5 bg-white border border-zinc-100 rounded-full flex items-center justify-center" />
                      )}
                      {node.name}
                    </div>
                    <p className="text-gray-700 text-sm font-semibold pr-4">
                      820 Yard
                    </p>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="p-4">
                  <RollAllocationTable
                    data={node.rolls}
                    nodeName={node.name}
                    onAllocateChange={handleAllocateChange}
                  />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </RightSideBarWithBottomBarLayout>
    </>
  );
};

const RightSideBarContent = ({ selectedRolls }: RightSideBarContentProps) => {
  // Group selected rolls by node name
  const groupedRolls = selectedRolls.reduce(
    (acc, roll) => {
      if (!acc[roll.nodeName]) {
        acc[roll.nodeName] = [];
      }
      acc[roll.nodeName].push(roll);
      return acc;
    },
    {} as Record<string, SelectedRoll[]>
  );

  const firstNodeName = Object.keys(groupedRolls)[0] || '';
  const firstRollId =
    firstNodeName && groupedRolls[firstNodeName]?.[0]?.rollId
      ? groupedRolls[firstNodeName][0].rollId
      : '';

  const [activeNode, setActiveNode] = useState<string>(firstNodeName);
  const [activeRoll, setActiveRoll] = useState<string>(firstRollId);

  return (
    <div className="flex flex-col gap-4">
      {/* Quantity Summary Card */}
      <div className="px-4 py-2 bg-gray-50 rounded border border-gray-300 flex justify-between items-center">
        <div className="flex flex-col gap-1.5">
          <div className="text-gray-700 text-xs font-semibold">
            Quantity Required
          </div>
          <div className="text-green-700 text-xs font-bold">120</div>
        </div>
        <div className="flex flex-col gap-1.5 items-end">
          <div className="text-gray-700 text-xs font-semibold">
            Quantity Remaining
          </div>
          <div className="text-red-600 text-xs font-bold">20</div>
        </div>
      </div>

      {/* Override Checkbox */}
      <div className="flex items-start gap-3">
        <Checkbox id="override-quantity" className="mt-0.5" />
        <Label
          htmlFor="override-quantity"
          className="flex-1 text-gray-500 text-xs font-normal cursor-pointer"
        >
          Override ordered quantity with reserved quantity
        </Label>
      </div>

      {/* Selected Nodes Section */}
      {/* Header */}
      <div className="flex-1 text-gray-700 text-sm font-semibold">
        Selected Nodes
      </div>

      {/* Node List */}
      {Object.keys(groupedRolls).length === 0 ? (
        <div className="text-center text-gray-500 text-sm">
          No rolls selected
        </div>
      ) : (
        <div>
          <Accordion
            type="single"
            collapsible
            value={activeNode}
            onValueChange={setActiveNode}
            className="space-y-2"
          >
            {Object.entries(groupedRolls).map(([nodeName, rolls]) => (
              <AccordionItem
                key={nodeName}
                value={nodeName}
                className="border border-zinc-100 rounded-lg"
              >
                <AccordionTrigger className="bg-zinc-50 px-3 py-2 rounded-lg hover:no-underline [&>svg]:w-3 [&>svg]:h-3">
                  <div className="flex items-center gap-2">
                    {activeNode === nodeName ? (
                      <div className="w-4 h-4 bg-blue-900 border border-blue-900 rounded-full flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-white rounded-full" />
                      </div>
                    ) : (
                      <div className="w-4 h-4 bg-white border border-zinc-300 rounded-full flex items-center justify-center" />
                    )}
                    <span className="text-gray-800 text-sm font-medium">
                      {nodeName}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-3 pb-3 pt-2">
                  <Accordion
                    type="single"
                    collapsible
                    value={activeRoll}
                    onValueChange={setActiveRoll}
                    className="space-y-2"
                  >
                    {rolls.map(roll => (
                      <AccordionItem
                        key={roll.rollId}
                        value={roll.rollId}
                        className="border border-gray-100 rounded-lg"
                      >
                        <AccordionTrigger className="bg-white px-3 py-2 rounded-lg hover:no-underline [&>svg]:w-2.5 [&>svg]:h-2.5">
                          <div className="flex items-center gap-2">
                            <span className="text-gray-700 text-xs font-medium">
                              Roll ID - {roll.rollId}
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-3 pb-2 pt-1">
                          <div className="flex flex-col gap-1">
                            <div className="flex justify-between items-center py-1">
                              <span className="text-gray-500 text-xs">
                                Length
                              </span>
                              <span className="text-gray-700 text-xs font-semibold">
                                {roll.rollLength}
                              </span>
                            </div>
                            <div className="flex justify-between items-center py-1">
                              <span className="text-gray-500 text-xs">
                                Status
                              </span>
                              <span className="text-green-700 text-xs font-semibold">
                                {roll.status}
                              </span>
                            </div>
                            <div className="flex justify-between items-center py-1">
                              <span className="text-gray-500 text-xs">ETA</span>
                              <span className="text-gray-700 text-xs font-semibold">
                                {roll.eta}
                              </span>
                            </div>
                            <div className="flex justify-between items-center py-1">
                              <span className="text-gray-500 text-xs">
                                Allocate
                              </span>
                              <span className="text-gray-700 text-xs font-semibold">
                                Yes
                              </span>
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      )}
    </div>
  );
};

const AllocationPage = () => {
  const mockNodes: AccordionNode[] = [
    {
      id: 'node-1',
      name: 'Dallas DC',
      rolls: mockRollData,
    },
    {
      id: 'node-2',
      name: 'New York DC',
      rolls: mockRollData2,
    },
  ];

  return <Allocation nodes={mockNodes} />;
};

export default AllocationPage;
