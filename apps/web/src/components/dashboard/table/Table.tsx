import {
  AllCommunityModule,
  ModuleRegistry,
  type CellClickedEvent,
  type ColDef,
  type RowClickedEvent,
} from 'ag-grid-community';
import { AgGridReact } from 'ag-grid-react';

// Register all Community features
ModuleRegistry.registerModules([AllCommunityModule]);

interface TableProps {
  rowData: Array<Record<string, unknown>>;
  columnDefs: ColDef[];
  loading?: boolean;
  onRowClicked?: (event: RowClickedEvent) => void;
  onCellClicked?: (event: CellClickedEvent) => void;
}

const Table: React.FC<TableProps> = ({
  rowData,
  columnDefs,
  loading = false,
  onRowClicked,
  onCellClicked,
}) => {
  const isEmpty = !loading && rowData.length === 0;

  return (
    <div className="ag-theme-alpine w-full">
      {loading ? (
        <div
          className="py-12 flex flex-col items-center justify-center gap-3"
          aria-label="Loading"
        >
          <div
            className="w-8 h-8 border-2 border-gray-200 border-t-tertiary rounded-full animate-spin"
            aria-hidden
          />
          <span className="text-sm text-muted-foreground">Searching...</span>
        </div>
      ) : (
        <AgGridReact
          rowData={rowData}
          columnDefs={columnDefs}
          rowHeight={40}
          headerHeight={40}
          domLayout="autoHeight"
          loading={false}
          suppressLoadingOverlay={true}
          suppressNoRowsOverlay={isEmpty ? false : true}
          overlayNoRowsTemplate={
            isEmpty
              ? '<span class="ag-overlay-no-rows-center text-sm text-muted-foreground">No results found.</span>'
              : undefined
          }
          onRowClicked={onRowClicked}
          onCellClicked={onCellClicked}
          defaultColDef={{
            resizable: true,
          }}
        />
      )}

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
