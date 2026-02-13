import { create } from 'zustand';

/** Allocation UI state per line (nodes, selected rolls, accordion, override). Restored when user returns to allocation. */
export interface AllocationState {
  nodes: Array<{
    id: string;
    name: string;
    rolls: Array<{
      rollId: string;
      rollLength: string;
      allocateLength: string;
      status: string;
      eta: string;
      allocate: boolean;
      tagNumber?: string;
      batchNo?: string;
    }>;
  }>;
  selectedRolls: Array<{
    rollId: string;
    nodeName: string;
    allocate: boolean;
    tagNumber?: string;
    batchNo?: string;
    [key: string]: unknown;
  }>;
  activeAccordion: string;
  overrideOrderedQuantity: boolean;
}

interface AllocationStoreState {
  stateByLineKey: Record<string, AllocationState>;
  setAllocationState: (lineId: string, state: AllocationState) => void;
  getAllocationState: (lineId: string) => AllocationState | undefined;
  clearAllocationState: (lineId: string) => void;
}

export const useAllocationStore = create<AllocationStoreState>((set, get) => ({
  stateByLineKey: {},
  setAllocationState: (lineId, state) =>
    set(prev => ({
      stateByLineKey: { ...prev.stateByLineKey, [lineId]: state },
    })),
  getAllocationState: lineId => get().stateByLineKey[lineId],
  clearAllocationState: lineId =>
    set(prev => {
      const next = { ...prev.stateByLineKey };
      delete next[lineId];
      return { stateByLineKey: next };
    }),
}));
