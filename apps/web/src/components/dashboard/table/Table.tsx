import { useRef } from 'react';
import {
  AllCommunityModule,
  ModuleRegistry,
  type CellClickedEvent,
  type ColDef,
  type GridReadyEvent,
  type RowClickedEvent,
  type SortChangedEvent,
} from 'ag-grid-community';
import { AgGridReact } from 'ag-grid-react';

// Register all Community features
ModuleRegistry.registerModules([AllCommunityModule]);

type GridApiForSort = {
  getSortModel?: () => { colId: string; sort: string }[];
  getColumnState?: () => {
    colId?: string;
    sort?: string | null;
    sortIndex?: number;
  }[];
};

interface TableProps {
  rowData: Array<Record<string, unknown>>;
  columnDefs: ColDef[];
  loading?: boolean;
  onRowClicked?: (event: RowClickedEvent) => void;
  onCellClicked?: (event: CellClickedEvent) => void;
  /** Server-side sort: header click reports here; use comparator so grid does not reorder data */
  onSortChange?: (field: string, direction: 'asc' | 'desc') => void;
  /** Suppress the "No rows" overlay */
  suppressNoRowsOverlay?: boolean;
}

const Table: React.FC<TableProps> = ({
  rowData,
  columnDefs,
  loading = false,
  onRowClicked,
  onCellClicked,
  onSortChange,
  suppressNoRowsOverlay: suppressNoRowsOverlayProp,
}) => {
  const isEmpty = !loading && rowData.length === 0;
  const gridApiRef = useRef<GridApiForSort | null>(null);

  const onGridReady = (e: GridReadyEvent) => {
    gridApiRef.current = e.api as GridApiForSort;
  };

  const handleSortChanged = (e: SortChangedEvent) => {
    if (!onSortChange) return;
    const api = (gridApiRef.current ?? e.api) as GridApiForSort;
    let colId: string | undefined;
    let sort: string | undefined;
    const legacyModel = api.getSortModel?.();
    if (legacyModel?.length) {
      colId = legacyModel[0].colId;
      sort = legacyModel[0].sort;
    } else {
      const state = api.getColumnState?.() ?? [];
      const sorted = state
        .filter(c => c.sort != null && c.sort !== '')
        .sort((a, b) => (a.sortIndex ?? 0) - (b.sortIndex ?? 0));
      if (sorted.length) {
        colId = sorted[0].colId;
        sort = sorted[0].sort ?? undefined;
      }
    }
    if (colId != null && sort) {
      onSortChange(colId, sort as 'asc' | 'desc');
    }
  };

  return (
    <div className="ag-theme-alpine w-full">
      <AgGridReact
        rowData={rowData}
        columnDefs={columnDefs}
        rowHeight={40}
        headerHeight={40}
        domLayout="autoHeight"
        loading={loading}
        suppressLoadingOverlay={!loading}
        suppressNoRowsOverlay={
          suppressNoRowsOverlayProp || !isEmpty ? true : false
        }
        overlayNoRowsTemplate={
          isEmpty
            ? '<span class="ag-overlay-no-rows-center text-sm text-muted-foreground">No results found.</span>'
            : undefined
        }
        overlayLoadingTemplate={
          '<span class="ag-overlay-loading-center text-sm text-muted-foreground">Loading...</span>'
        }
        onGridReady={onGridReady}
        onRowClicked={onRowClicked}
        onCellClicked={onCellClicked}
        onSortChanged={handleSortChanged}
        defaultColDef={{
          resizable: true,
          sortable: !!onSortChange,
          comparator: onSortChange ? () => 0 : undefined,
        }}
      />

      <style>{`
        .ag-theme-alpine {
          --ag-background-color: #ffffff;
          --ag-header-background-color: #ffffff;
          --ag-odd-row-background-color: #ffffff;
          --ag-row-hover-color: #f1f5f9;
          --ag-foreground-color: #71717A;
          --ag-font-size: 14px;
          --ag-font-family: Inter, sans-serif;
          --ag-borders: none;
          --ag-row-border-width: 0px;
          --ag-cell-horizontal-border: none;
        }
        .ag-theme-alpine .ag-root-wrapper {
          border: none;
        }
        .ag-theme-alpine .ag-header {
        }
        .ag-theme-alpine .ag-row {
        }
        .ag-theme-alpine .ag-cell {
          border: none;
        }
      `}</style>
    </div>
  );
};

export default Table;
