import {
  AllCommunityModule,
  ModuleRegistry,
  type CellClickedEvent,
  type ColDef,
  type RowClickedEvent,
} from 'ag-grid-community';
import { AgGridReact } from 'ag-grid-react';
import { useMemo } from 'react';

// Register all Community features
ModuleRegistry.registerModules([AllCommunityModule]);

// Skeleton cell renderer for loading state
const SkeletonCellRenderer = () => {
  return (
    <div className="animate-pulse">
      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
    </div>
  );
};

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
  // Generate skeleton row data when loading
  const skeletonRowData = useMemo(() => {
    if (!loading) return [];
    // Generate 5 skeleton rows
    return Array.from({ length: 5 }, (_, index) => {
      const skeletonRow: Record<string, unknown> = {};
      columnDefs.forEach(col => {
        if (col.field) {
          skeletonRow[col.field] = `skeleton-${index}-${col.field}`;
        }
      });
      return skeletonRow;
    });
  }, [loading, columnDefs]);

  // Create column definitions with skeleton cell renderer when loading
  const columnsWithSkeleton = useMemo(() => {
    if (!loading) return columnDefs;
    
    return columnDefs.map(col => ({
      ...col,
      cellRenderer: loading ? SkeletonCellRenderer : col.cellRenderer,
      // Disable interactions during loading
      suppressMovable: true,
      sortable: false,
      filter: false,
    }));
  }, [loading, columnDefs]);

  // Use skeleton data when loading, otherwise use actual data
  const displayRowData = loading ? skeletonRowData : rowData;

  return (
    <div className="ag-theme-alpine w-full">
      <AgGridReact
        rowData={displayRowData}
        columnDefs={columnsWithSkeleton}
        rowHeight={40}
        headerHeight={40}
        domLayout="autoHeight"
        loading={loading}
        suppressLoadingOverlay={true}
        suppressNoRowsOverlay={loading}
        onRowClicked={loading ? undefined : onRowClicked}
        onCellClicked={loading ? undefined : onCellClicked}
        defaultColDef={{
          resizable: true,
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
