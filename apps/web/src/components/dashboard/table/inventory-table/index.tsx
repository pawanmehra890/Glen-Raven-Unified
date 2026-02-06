import React from 'react';

export type InventoryColumn = {
  key: string;
  label: string;
  width?: string;
};

export type InventoryRow = Record<string, string | number | React.ReactNode>;

export type InventoryTableProps = {
  columns: InventoryColumn[];
  data: InventoryRow[];
  className?: string;
};

const InventoryTable: React.FC<InventoryTableProps> = ({
  columns,
  data,
  className = '',
}) => {
  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="w-full text-left">
        <thead className="bg-[#F9FAFB] border-b border-[#F4F4F5]">
          <tr>
            {columns.map(column => (
              <th
                key={column.key}
                className="px-4 py-3 text-[12px] font-medium text-[#71717A] font-extrabold"
                style={{ width: column.width }}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index} className="border-b border-[#F4F4F5]">
              {columns.map(column => (
                <td
                  key={`${index}-${column.key}`}
                  className="px-4 py-3 text-[12px] text-[#71717A] font-medium"
                >
                  {row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default InventoryTable;
