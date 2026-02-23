/**
 * Allocation Page – On click of Allocation chip/button from Cart.
 *
 * Services called (in order):
 * 1. GetOrderLineDetailsforReservedQuantity – Multi-API to show already reserved RCN.
 * 2. FindInventoryEx – Show list of RCN (rolls) available for allocation.
 * 3. GetFulfillmentOptionsWrapperService – (On quantity tab out) Cancel existing reservation,
 *    get fulfillment options (Pick, Ship, Delivery). TODO: Integrate when quantity is edited.
 * 4. AddReservations – Confirm allocation. If OverrideOrderedQuantity=Y, overrides ordered qty;
 *    else adjusts RCN quantity to match ordered quantity. Calls ChangeOrderSchedule API.
 *
 * Data flow: allocationLine from store (set on Allocation chip click) → fetch OrderLineDetails
 * + FindInventoryEx → map to nodes/rolls → user selects rolls, optionally overrides qty →
 * Confirm → AddReservations → markLineAllocatedForOrder → back to cart.
 */
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { OrderPageHeader } from '@/components/dashboard/order-tracking';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import RightSideBarWithBottomBarLayout from '@/layouts/right-sidebar-with-bottom-bar';
import { Loader2 } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import {
  useTabsStore,
  useGetOrderLineDetailsforReservedQuantity,
  useFindInventoryEx,
  useAddReservations,
} from '@glen-raven/shared';
import { PencilIcon, CheckIcon, XIcon } from '@/assets/icons';
import { useOrderDataStore } from '@glen-raven/shared/stores/order';
import { getTabContent } from '@/utils/tabContentMap';
import { useAllocationStore } from '@/stores/allocation.store';

type RollData = {
  rollId: string;
  rollLength: string;
  allocateLength: string;
  status: string;
  eta: string;
  allocate: boolean;
  /** For AddReservations payload */
  tagNumber?: string;
  batchNo?: string;
};

type SelectedRoll = RollData & {
  nodeName: string;
};

/** Normalize unit for display: show "YD" instead of "Yard"/"YARD", etc. */
function normalizeUnit(unit: string): string {
  const u = unit.trim();
  if (/^yard(s)?$/i.test(u)) return 'YD';
  if (/^foot|feet|ft$/i.test(u)) return 'FT';
  if (/^meter(s)?$/i.test(u)) return 'M';
  return u || 'YD';
}

/** Parse "100 YD" or "1.00 Yard" into { number: "100", unit: "YD" }. Only the number is editable; unit stays fixed. */
function parseAllocateLength(s: string): { number: string; unit: string } {
  const trimmed = s.trim();
  const lastSpace = trimmed.lastIndexOf(' ');
  if (lastSpace <= 0) return { number: trimmed || '0', unit: 'YD' };
  const number = trimmed.slice(0, lastSpace).trim();
  const rawUnit = trimmed.slice(lastSpace + 1).trim() || 'YD';
  return { number, unit: normalizeUnit(rawUnit) };
}

/** Format length for display: always show unit as "YD" (not "Yard"). */
function formatLengthForDisplay(s: string): string {
  const { number, unit } = parseAllocateLength(s);
  return `${number} ${unit}`;
}

/** Sum allocateLength (numeric part) of selected rolls. */
function totalAllocateQuantity(rolls: { allocateLength: string }[]): number {
  return rolls.reduce(
    (sum, r) =>
      sum + (parseFloat(parseAllocateLength(r.allocateLength).number) || 0),
    0
  );
}

type RollAllocationTableProps = {
  data: RollData[];
  nodeName: string;
  onAllocateChange: (
    rollId: string,
    checked: boolean,
    nodeName: string
  ) => void;
  onAllocateLengthChange?: (
    rollId: string,
    newAllocateLength: string,
    nodeName: string
  ) => void;
};

type AccordionNode = {
  id: string;
  name: string;
  rolls: RollData[];
};

type RightSideBarContentProps = {
  selectedRolls: SelectedRoll[];
  quantityRequired: string;
  totalSelectedQuantity: number;
  overrideOrderedQuantity: boolean;
  onOverrideChange: (checked: boolean) => void;
  unit?: string;
};

/** Map FindInventoryEx response to nodes/rolls for the allocation UI */
function mapInventoryToNodes(
  inventoryResponse: {
    InventorySupplies?: {
      Items?: {
        Item?: Array<{
          ItemID: string;
          UnitOfMeasure?: string;
          Nodes?: {
            Node?: Array<{
              Node: string;
              Supplies?: {
                Supply?: Array<{
                  ShipNode: string;
                  AvailableQuantity: string;
                  FirstShipDate?: string;
                  Tag?: {
                    TagNumber: string;
                    BatchNo: string;
                    LotAttribute1?: string;
                    RevisionNo?: string;
                  };
                }>;
              };
            }>;
          };
        }>;
      };
    };
  } | null,
  uom: string
): AccordionNode[] {
  if (!inventoryResponse?.InventorySupplies?.Items?.Item) return [];
  const uomLabel = uom || 'YD';
  const nodes: AccordionNode[] = [];
  for (const item of inventoryResponse.InventorySupplies.Items.Item) {
    const itemUom = item.UnitOfMeasure || uomLabel;
    const nodeList = item.Nodes?.Node ?? [];
    for (const node of nodeList) {
      const supplies = node.Supplies?.Supply ?? [];
      const rolls: RollData[] = supplies.map(s => {
        const qty = s.AvailableQuantity ?? '0';
        const tag = s.Tag;
        const tagNumber = tag?.TagNumber ?? s.ShipNode;
        return {
          rollId: tagNumber,
          rollLength: `${qty} ${itemUom}`,
          allocateLength: `${qty} ${itemUom}`,
          status: 'In Stock',
          eta: s.FirstShipDate ? '4 Days' : 'N/A',
          allocate: false,
          tagNumber: tag?.TagNumber,
          batchNo: tag?.BatchNo,
        };
      });
      if (rolls.length > 0) {
        nodes.push({
          id: node.Node,
          name: node.Node,
          rolls,
        });
      }
    }
  }
  return nodes;
}

const RollAllocationTable = ({
  data,
  nodeName,
  onAllocateChange,
  onAllocateLengthChange,
}: RollAllocationTableProps) => {
  const [editingRowId, setEditingRowId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState<string>('');
  const [editUnit, setEditUnit] = useState<string>('YD');

  const handleEditClick = (rollId: string, currentValue: string) => {
    const { number, unit } = parseAllocateLength(currentValue);
    setEditingRowId(rollId);
    setEditValue(number);
    setEditUnit(unit);
  };

  const handleSave = () => {
    if (editingRowId) {
      const newAllocateLength = `${editValue.trim() || '0'} ${editUnit}`;
      onAllocateLengthChange?.(editingRowId, newAllocateLength, nodeName);
    }
    setEditingRowId(null);
    setEditValue('');
  };

  const handleCancel = () => {
    setEditingRowId(null);
    setEditValue('');
  };

  return (
    <table className="w-full">
      <thead>
        <tr className="border-b border-zinc-100">
          <th className="px-3 py-2 text-left text-zinc-500 text-xs font-normal w-32">
            Roll ID
          </th>
          <th className="px-3 py-2 text-left text-zinc-500 text-xs font-normal w-28">
            Roll Length
          </th>
          <th className="px-3 py-2 text-left text-zinc-500 text-xs font-normal w-40">
            Allocate Length
          </th>
          <th className="px-3 py-2 text-left text-zinc-500 text-xs font-normal w-24">
            Status
          </th>
          <th className="px-3 py-2 text-left text-zinc-500 text-xs font-normal w-24">
            ETA
          </th>
          <th className="px-3 py-2 text-center text-zinc-500 text-xs font-normal w-20">
            Allocate
          </th>
          <th className="px-3 py-2 text-center text-zinc-500 text-xs font-normal w-24">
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
            <td className="px-3 py-2.5 text-gray-900 text-sm w-32">
              {row.rollId}
            </td>
            <td className="px-3 py-2.5 text-gray-900 text-sm text-left w-28">
              <div className="flex items-center justify-start gap-2 min-h-8">
                {formatLengthForDisplay(row.rollLength)}
              </div>
            </td>
            <td className="px-3 py-2.5 text-gray-900 text-sm text-left w-40">
              <div className="flex items-center justify-start gap-2 min-h-8">
                {editingRowId === row.rollId ? (
                  <>
                    <input
                      type="text"
                      inputMode="decimal"
                      value={editValue}
                      onChange={e => setEditValue(e.target.value)}
                      className="w-20 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      autoFocus
                    />
                    <span className="text-gray-700 text-sm font-medium min-w-6">
                      {editUnit}
                    </span>
                  </>
                ) : (
                  formatLengthForDisplay(row.allocateLength)
                )}
              </div>
            </td>
            <td className="px-3 py-2.5 text-left w-24">
              <span className="inline-block px-1 py-0.5 bg-green-800 text-white text-xs font-semibold rounded-sm">
                {row.status}
              </span>
            </td>
            <td className="px-3 py-2.5 text-gray-900 text-sm text-left w-24">
              {row.eta}
            </td>
            <td className="px-3 py-2.5 text-left w-20">
              <div className="flex justify-center">
                <Checkbox
                  checked={row.allocate}
                  onCheckedChange={checked =>
                    onAllocateChange(row.rollId, checked === true, nodeName)
                  }
                />
              </div>
            </td>
            <td className="px-3 py-2.5 text-left w-24">
              <div className="flex justify-center gap-1 min-w-13">
                {editingRowId !== row.rollId ? (
                  <button
                    onClick={() =>
                      handleEditClick(row.rollId, row.allocateLength)
                    }
                    className="w-6 h-6 bg-zinc-800/10 rounded-sm flex items-center justify-center hover:bg-zinc-800/20 transition-colors"
                  >
                    <PencilIcon className="w-3 h-3 text-zinc-800" />
                  </button>
                ) : (
                  <>
                    <button
                      onClick={handleSave}
                      className="w-6 h-6 bg-green-800/10 rounded-sm flex items-center justify-center hover:bg-green-800/20 text-green-800 transition-colors"
                    >
                      <CheckIcon className="size-3" />
                    </button>
                    <button
                      onClick={handleCancel}
                      className="w-6 h-6 bg-red-800/10 rounded-sm flex items-center justify-center hover:bg-red-800/20 text-red-800 transition-colors"
                    >
                      <XIcon className="size-3" />
                    </button>
                  </>
                )}
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

const Allocation = () => {
  const { activeTabId, updateTabContent, getTabData } = useTabsStore();
  const {
    currentOrderId,
    getCustomerSelect,
    allocationLine,
    setAllocationLine,
    markLineAllocatedForOrder,
    getLineAllocationIdsForOrder,
  } = useOrderDataStore();
  const tabData = getTabData(activeTabId ?? '');
  const orderNo = tabData?.OrderNo ?? currentOrderId ?? '';
  const orderHeaderKey = tabData?.OrderHeaderKey ?? '';
  const customerSelect = orderNo ? getCustomerSelect(orderNo) : undefined;
  const addressData = customerSelect?.address as
    | {
        shipToAddress?: { state?: string };
      }
    | undefined;
  const { getAllocationState, setAllocationState, clearAllocationState } =
    useAllocationStore();

  const [nodes, setNodes] = useState<AccordionNode[]>([]);
  const [activeAccordion, setActiveAccordion] = useState<string>('');
  const [selectedRolls, setSelectedRolls] = useState<SelectedRoll[]>([]);
  const [overrideOrderedQuantity, setOverrideOrderedQuantity] = useState(false);
  const selectedRollsRef = useRef<SelectedRoll[]>([]);
  selectedRollsRef.current = selectedRolls;

  const lineCacheKey = allocationLine?.lineId ?? '';

  const { mutate: fetchOrderLineDetails } =
    useGetOrderLineDetailsforReservedQuantity({
      onSuccess: _response => {
        // Response contains OrderLineReservations – already reserved RCN from server.
        // TODO: Parse and merge with FindInventoryEx to pre-select existing reservations.
      },
      onError: e =>
        console.error('GetOrderLineDetailsforReservedQuantity failed', e),
    });
  const { mutate: fetchFindInventory, isSubmitting: loadingInventory } =
    useFindInventoryEx({
      onSuccess: (response, variables) => {
        const uom =
          variables?.PromiseLines?.PromiseLine?.[0]?.UnitOfMeasure ?? 'YD';
        let nextNodes = mapInventoryToNodes(response as any, uom);
        let initialSelectedRolls: SelectedRoll[] = [];
        let initialAccordion = nextNodes.length > 0 ? nextNodes[0].id : '';

        const line = useOrderDataStore.getState().allocationLine;
        const orderKey =
          useTabsStore
            .getState()
            .getTabData(useTabsStore.getState().activeTabId ?? '')
            ?.OrderHeaderKey ??
          useOrderDataStore.getState().currentOrderId ??
          '';
        const existingAllocationIds =
          line && orderKey
            ? getLineAllocationIdsForOrder(orderKey, line.lineId)
            : [];

        if (existingAllocationIds.length > 0) {
          const idSet = new Set(
            existingAllocationIds.map(id => String(id).trim()).filter(Boolean)
          );
          nextNodes = nextNodes.map(node => ({
            ...node,
            rolls: node.rolls.map(roll => {
              const matches =
                idSet.has(String(roll.rollId).trim()) ||
                (roll.tagNumber != null &&
                  idSet.has(String(roll.tagNumber).trim()));
              if (matches) {
                initialSelectedRolls.push({
                  ...roll,
                  allocate: true,
                  nodeName: node.name,
                });
                return { ...roll, allocate: true };
              }
              return roll;
            }),
          }));
          const firstSelectedNodeId = initialSelectedRolls[0]
            ? nextNodes.find(n =>
                n.rolls.some(
                  r =>
                    r.rollId === initialSelectedRolls[0].rollId ||
                    r.tagNumber === initialSelectedRolls[0].tagNumber
                )
              )?.id
            : undefined;
          if (firstSelectedNodeId) initialAccordion = firstSelectedNodeId;
        }

        setNodes(nextNodes);
        setSelectedRolls(initialSelectedRolls);
        setActiveAccordion(initialAccordion);
        const cacheKey = line?.lineId ?? '';
        if (cacheKey) {
          setAllocationState(cacheKey, {
            nodes: nextNodes,
            selectedRolls: initialSelectedRolls,
            activeAccordion: initialAccordion,
            overrideOrderedQuantity: false,
          });
        }
      },
      onError: e => console.error('FindInventoryEx failed', e),
    });
  const { mutate: addReservations, isSubmitting: confirming } =
    useAddReservations({
      onSuccess: () => {
        const tabsState = useTabsStore.getState();
        const orderKey =
          tabsState.getTabData(tabsState.activeTabId ?? '')?.OrderNo ??
          useOrderDataStore.getState().currentOrderId ??
          '';
        const line = useOrderDataStore.getState().allocationLine;
        if (line && orderKey) {
          const allocationIds = selectedRollsRef.current
            .map(r => r.rollId ?? r.tagNumber ?? '')
            .filter(Boolean);
          markLineAllocatedForOrder(orderKey, line.lineId, allocationIds);
          clearAllocationState(line.lineId);
        }
        setAllocationLine(null);
        goBackToCart();
      },
      onError: e => console.error('AddReservations failed', e),
    });

  useEffect(() => {
    if (!allocationLine) {
      setNodes([]);
      setSelectedRolls([]);
      setActiveAccordion('');
      setOverrideOrderedQuantity(false);
      return;
    }
    const key = allocationLine.lineId;
    const existing = getAllocationState(key);
    if (existing?.nodes?.length) {
      setNodes(existing.nodes as AccordionNode[]);
      setSelectedRolls((existing.selectedRolls || []) as SelectedRoll[]);
      setActiveAccordion(
        existing.activeAccordion ||
          ((existing.nodes[0] as AccordionNode)?.id ?? '')
      );
      setOverrideOrderedQuantity(existing.overrideOrderedQuantity ?? false);
      return;
    }

    fetchOrderLineDetails({
      AggregateSupplyOfNonRequestedTag: 'N',
      DemandType: '',
      IgnoreOrdering: 'Y',
      IgnoreUnpromised: 'Y',
      MaximumRecords: '900',
      NAFTAChecked: 'N',
      NonPFASInventory: 'N',
      OrderLineKey: allocationLine.orderLineKey,
      OrganizationCode: 'TV',
      OverrideReservationQuantity: 'N',
      ShipNode: allocationLine.shipNode,
      PromiseLines: {
        PromiseLine: [
          {
            ItemID: allocationLine.itemId,
            ProductClass: 'A',
            RequiredQty: allocationLine.quantity,
            UnitOfMeasure: allocationLine.unitOfMeasure,
          },
        ],
      },
    });
    fetchFindInventory({
      AggregateSupplyOfNonRequestedTag: 'N',
      IgnoreOrdering: 'Y',
      NonPFASInventory: 'N',
      OrganizationCode: 'TV',
      PromiseLines: {
        PromiseLine: [
          {
            ItemID: allocationLine.itemId,
            ProductClass: 'A',
            RequiredQty: allocationLine.quantity,
            ShipNode: allocationLine.shipNode,
            UnitOfMeasure: allocationLine.unitOfMeasure,
            Tag: { LotAttribute1: '' },
          },
        ],
      },
    });
  }, [allocationLine?.orderLineKey, allocationLine?.lineId]);

  useEffect(() => {
    if (!lineCacheKey || nodes.length === 0) return;
    setAllocationState(lineCacheKey, {
      nodes,
      selectedRolls,
      activeAccordion,
      overrideOrderedQuantity,
    });
  }, [
    lineCacheKey,
    nodes,
    selectedRolls,
    activeAccordion,
    overrideOrderedQuantity,
    setAllocationState,
  ]);

  const goBackToCart = () => {
    setAllocationLine(null);
    if (activeTabId) {
      const previousContent = getTabContent('cart-in-products');
      if (previousContent) updateTabContent(activeTabId, previousContent);
    }
  };

  const handleConfirmAllocation = () => {
    if (!allocationLine || !orderHeaderKey) return;
    const rollsWithTag = selectedRolls.filter(
      r => r.tagNumber ?? r.rollId
    );
    if (rollsWithTag.length === 0) {
      console.warn('Select at least one roll with a tag to allocate');
      return;
    }
    // Per doc: AddReservations – one OrderLineReservation per selected RCN with Quantity.
    // OverrideOrderedQuantity=Y → override ordered qty; else adjust RCN to match ordered qty.
    const promiseLines = rollsWithTag.map(roll => {
      const qty = parseFloat(parseAllocateLength(roll.allocateLength).number) || 0;
      const tagNumber = roll.tagNumber ?? roll.rollId;
      return {
        ItemID: allocationLine.itemId,
        LineId: allocationLine.lineId,
        ProductClass: 'A',
        ReqEndDate: '',
        ReqStartDate: '',
        RequiredQty: String(Math.max(0, qty)),
        ShipNode: roll.nodeName || allocationLine.shipNode,
        UnitOfMeasure: allocationLine.unitOfMeasure,
        Tag: {
          BatchNo: roll.batchNo ?? tagNumber,
          LotAttribute1: 'N',
          LotNumber: '',
          RevisionNo: 'Y',
          TagNumber: tagNumber,
        },
      };
    });
    addReservations({
      AggregateSupplyOfNonRequestedTag: 'N',
      CheckInventory: 'Y',
      DisplayLocalizedFieldInLocale: 'en_US_EST',
      IgnoreOrdering: 'Y',
      IsIntendToUpdate: 'N',
      OrganizationCode: 'TV',
      ReservationParameters: {
        AllowPartialReservation: 'N',
        ReservationID: `${orderHeaderKey}_${allocationLine.lineId}`,
      },
      ShipToAddress: { State: addressData?.shipToAddress?.state ?? 'MO' },
      PromiseLines: { PromiseLine: promiseLines },
    });
  };

  const handleAllocateChange = (
    rollId: string,
    checked: boolean,
    nodeName: string
  ) => {
    if (checked && !overrideOrderedQuantity) {
      const roll = nodes
        .find(n => n.name === nodeName)
        ?.rolls.find(r => r.rollId === rollId);
      if (roll) {
        const orderedQtyNum =
          parseFloat(allocationLine?.orderedQty ?? '0') || 0;
        const currentTotal = totalAllocateQuantity(selectedRolls);
        const rollQty =
          parseFloat(parseAllocateLength(roll.allocateLength).number) || 0;
        if (currentTotal + rollQty > orderedQtyNum) {
          return;
        }
      }
    }
    setNodes(prevNodes => {
      const nextNodes = prevNodes.map(node =>
        node.name === nodeName
          ? {
              ...node,
              rolls: node.rolls.map(roll =>
                roll.rollId === rollId ? { ...roll, allocate: checked } : roll
              ),
            }
          : node
      );
      if (checked) {
        const roll = nextNodes
          .find(n => n.name === nodeName)
          ?.rolls.find(r => r.rollId === rollId);
        if (roll) {
          setSelectedRolls(prev => {
            if (prev.some(r => r.rollId === rollId)) return prev;
            return [...prev, { ...roll, allocate: true, nodeName }];
          });
        }
      } else {
        setSelectedRolls(prev => prev.filter(r => r.rollId !== rollId));
      }
      return nextNodes;
    });
  };

  const handleAllocateLengthChange = (
    rollId: string,
    newAllocateLength: string,
    nodeName: string
  ) => {
    setNodes(prevNodes =>
      prevNodes.map(node =>
        node.name === nodeName
          ? {
              ...node,
              rolls: node.rolls.map(roll =>
                roll.rollId === rollId
                  ? { ...roll, allocateLength: newAllocateLength }
                  : roll
              ),
            }
          : node
      )
    );
    setSelectedRolls(prev =>
      prev.map(r =>
        r.rollId === rollId && r.nodeName === nodeName
          ? { ...r, allocateLength: newAllocateLength }
          : r
      )
    );
  };

  if (!allocationLine) {
    return (
      <>
        <OrderPageHeader showDeliverToRow={false} />
        <div className="flex flex-col items-center justify-center flex-1 p-8 gap-4">
          <p className="text-gray-600 text-sm">
            No line selected for allocation.
          </p>
          <Button variant="outline" onClick={goBackToCart}>
            Back to Cart
          </Button>
        </div>
      </>
    );
  }

  const activeNodeName = nodes.find(n => n.id === activeAccordion)?.name ?? '';
  const orderedQtyNum = parseFloat(allocationLine?.orderedQty ?? '0') || 0;
  const totalSelectedQty = totalAllocateQuantity(selectedRolls);
  const totalWithinOrdered =
    overrideOrderedQuantity || totalSelectedQty <= orderedQtyNum;
  const canConfirm =
    selectedRolls.length > 0 &&
    !!activeAccordion &&
    selectedRolls.every(r => r.nodeName === activeNodeName) &&
    totalWithinOrdered;

  return (
    <>
      <OrderPageHeader showDeliverToRow={false} />
      <div className="relative flex flex-1 flex-row min-h-0 w-full overflow-hidden">
        <RightSideBarWithBottomBarLayout
          wrapperContainerClassName="flex-1 min-w-0"
          rightSidebar={
            <RightSideBarContent
              selectedRolls={selectedRolls}
              quantityRequired={allocationLine.orderedQty}
              totalSelectedQuantity={totalSelectedQty}
              overrideOrderedQuantity={overrideOrderedQuantity}
              onOverrideChange={setOverrideOrderedQuantity}
              unit={normalizeUnit(allocationLine.unitOfMeasure)}
            />
          }
          bottomBar={
            <>
              <Button
                variant="outline"
                onClick={goBackToCart}
                disabled={confirming}
              >
                Cancel
              </Button>
              <Button
                variant="tertiary"
                onClick={handleConfirmAllocation}
                disabled={confirming || !canConfirm}
              >
                {confirming ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Confirming…
                  </>
                ) : (
                  'Confirm Allocation'
                )}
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

            {loadingInventory ? (
              <div className="py-8 text-center text-gray-500 text-sm">
                Loading inventory…
              </div>
            ) : (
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
                          <span>{node.name}</span>
                          <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded">
                            Allocated
                          </span>
                        </div>
                        <p className="text-gray-700 text-sm font-semibold pr-4">
                          {allocationLine.orderedQty}{' '}
                          {normalizeUnit(allocationLine.unitOfMeasure)}
                        </p>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="p-4">
                      <RollAllocationTable
                        data={node.rolls}
                        nodeName={node.name}
                        onAllocateChange={handleAllocateChange}
                        onAllocateLengthChange={handleAllocateLengthChange}
                      />
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            )}
          </div>
        </RightSideBarWithBottomBarLayout>
        {confirming && (
          <div
            className="absolute inset-0 z-10 flex items-center justify-center bg-background/80"
            aria-live="polite"
            aria-busy="true"
          >
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
              <span className="text-sm font-medium text-muted-foreground">
                Processing reservation…
              </span>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

const RightSideBarContent = ({
  selectedRolls,
  quantityRequired,
  totalSelectedQuantity,
  overrideOrderedQuantity,
  onOverrideChange,
  unit = 'YD',
}: RightSideBarContentProps) => {
  const orderedQtyNum = parseFloat(quantityRequired) || 0;
  const quantityRemaining = Math.max(0, orderedQtyNum - totalSelectedQuantity);
  const exceedsOrdered =
    !overrideOrderedQuantity && totalSelectedQuantity > orderedQtyNum;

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
          <div className="text-gray-700 text-[10px] font-semibold">
            Quantity Required
          </div>
          <div className="text-green-700 text-xs font-bold">
            {quantityRequired} {unit}
          </div>
        </div>
        <div className="flex flex-col gap-1.5 items-end">
          <div className="text-gray-700 text-[10px] font-semibold">
            Quantity Remaining
          </div>
          <div className="text-[#EA4646] text-xs font-bold">
            {quantityRemaining.toFixed(2)} {unit}
          </div>
        </div>
      </div>

      {/* Override Checkbox */}
      <div className="flex items-start gap-3">
        <Checkbox
          id="override-quantity"
          className="mt-0.5"
          checked={overrideOrderedQuantity}
          onCheckedChange={c => onOverrideChange(c === true)}
        />
        <Label
          htmlFor="override-quantity"
          className="flex-1 text-gray-500 text-xs font-normal cursor-pointer"
        >
          Override ordered quantity with reserved quantity
        </Label>
      </div>
      {exceedsOrdered && (
        <p className="text-amber-700 text-xs font-medium bg-amber-50 border border-amber-200 rounded px-3 py-2">
          Total selected exceeds ordered quantity. Enable override to allow, or
          reduce selected quantity.
        </p>
      )}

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
                        <AccordionContent className="px-3 pb-2 pt-1 border-t border-border">
                          <div className="flex flex-col gap-1">
                            <div className="flex justify-between items-center py-1">
                              <span className="text-gray-500 text-xs">
                                Length
                              </span>
                              <span className="text-gray-700 text-xs font-semibold">
                                {formatLengthForDisplay(roll.rollLength)}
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

export default Allocation;
