import React, { useState } from 'react';
import Select from '../../../input/select';

export type PaginationProps = {
  currentPage?: number;
  totalPages?: number;
  resultsPerPage?: number;
  resultsPerPageOptions?: number[];
  onPageChange?: (page: number) => void;
  onResultsPerPageChange?: (resultsPerPage: number) => void;
  /** Cursor-based: only Previous / Next; optional page dropdown (e.g. 0 of 0 when empty) */
  cursorMode?: boolean;
  hasNext?: boolean;
  hasPrev?: boolean;
  onNext?: () => void;
  onPrev?: () => void;
  cursorTotalPages?: number;
  cursorCurrentPage?: number;
};

const Pagination: React.FC<PaginationProps> = ({
  currentPage: initialPage = 1,
  totalPages = 1,
  resultsPerPage: initialResultsPerPage = 10,
  resultsPerPageOptions = [10, 15, 20, 25, 50],
  onPageChange,
  onResultsPerPageChange,
  cursorMode = false,
  hasNext: cursorHasNext = false,
  hasPrev: cursorHasPrev = false,
  onNext: onCursorNext,
  onPrev: onCursorPrev,
  cursorTotalPages,
  cursorCurrentPage = 0,
}) => {
  const [currentPage, setCurrentPage] = useState(initialPage);

  React.useEffect(() => {
    setCurrentPage(initialPage);
  }, [initialPage]);

  const resultsPerPage = initialResultsPerPage;

  const handlePrevious = () => {
    if (cursorMode && onCursorPrev) {
      onCursorPrev();
      return;
    }
    if (currentPage > 1 && onPageChange) {
      const newPage = currentPage - 1;
      setCurrentPage(newPage);
      onPageChange(newPage);
    }
  };

  const handleNext = () => {
    if (cursorMode && onCursorNext) {
      onCursorNext();
      return;
    }
    if (currentPage < totalPages && onPageChange) {
      const newPage = currentPage + 1;
      setCurrentPage(newPage);
      onPageChange(newPage);
    }
  };

  const canGoPrev = cursorMode ? cursorHasPrev : currentPage > 1;
  const canGoNext = cursorMode ? cursorHasNext : currentPage < totalPages;

  // const handlePageInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const val = parseInt(e.target.value, 10);
  //   if (!isNaN(val) && val >= 1 && val <= totalPages) {
  //     onPageChange(val);
  //   }
  // };

  // const handlePageInputBlur = (e: React.FocusEvent<HTMLInputElement>) => {
  //   const val = parseInt(e.target.value, 10);
  //   if (isNaN(val) || val < 1) {
  //     e.target.value = String(currentPage);
  //   } else if (val > totalPages) {
  //     e.target.value = String(totalPages);
  //     onPageChange(totalPages);
  //   }
  // };

  // const handlePageIncrement = () => {
  //   if (currentPage < totalPages) {
  //     onPageChange(currentPage + 1);
  //   }
  // };

  // const handlePageDecrement = () => {
  //   if (currentPage > 1) {
  //     onPageChange(currentPage - 1);
  //   }
  // };

  const selectOptions = resultsPerPageOptions.map(opt => ({
    value: String(opt),
    label: String(opt),
  }));

  return (
    <div className="flex items-center justify-between w-full px-4 py-3 bg-white border-t border-[#E4E4E7]">
      {/* Left group: Previous, [Page select when not cursorMode], Next */}
      <div className="flex items-center gap-4">
        <button
          onClick={handlePrevious}
          disabled={!canGoPrev}
          className={`px-3 py-2 text-sm font-medium bg-white rounded-[6px] ${
            !canGoPrev
              ? 'text-gray-400 cursor-not-allowed'
              : 'text-tertiary hover:bg-gray-50 cursor-pointer'
          }`}
        >
          Previous
        </button>

        {(!cursorMode || cursorTotalPages !== undefined) && (
          <div className="flex items-center gap-2">
            <Select
              options={
                cursorMode && cursorTotalPages !== undefined
                  ? cursorTotalPages === 0
                    ? [{ value: '0', label: '0' }]
                    : Array.from({ length: cursorTotalPages }, (_, i) => ({
                        value: String(i + 1),
                        label: String(i + 1),
                      }))
                  : Array.from({ length: totalPages }, (_, i) => ({
                      value: String(i + 1),
                      label: String(i + 1),
                    }))
              }
              value={
                cursorMode && cursorTotalPages !== undefined
                  ? String(cursorCurrentPage)
                  : String(currentPage)
              }
              disabled={cursorMode}
              onChange={val => {
                if (cursorMode) return;
                const newPage = parseInt(val, 10);
                setCurrentPage(newPage);
                onPageChange?.(newPage);
              }}
              placeholder="Page"
              showSearch={false}
              showClear={false}
              className="w-18 rounded-[12px] border border-[#E4E4E7] bg-[#F4F4F5]"
            />
            <span className="text-sm text-gray-900 whitespace-nowrap">
              of{' '}
              {cursorMode && cursorTotalPages !== undefined
                ? cursorTotalPages
                : totalPages}
            </span>
          </div>
        )}

        <button
          onClick={handleNext}
          disabled={!canGoNext}
          className={`px-3 py-2 text-sm font-medium bg-white rounded-[6px] ${
            !canGoNext
              ? 'text-gray-400 cursor-not-allowed'
              : 'text-tertiary hover:bg-gray-50 cursor-pointer'
          }`}
        >
          Next
        </button>
      </div>

      {/* Right group: Results per page label + dropdown */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-900 whitespace-nowrap">
          Results per page
        </span>
        <Select
          key={`rpp-${resultsPerPage}`}
          options={selectOptions}
          value={String(resultsPerPage)}
          onChange={val => {
            const newValue = parseInt(val, 10);
            if (!isNaN(newValue)) onResultsPerPageChange?.(newValue);
          }}
          placeholder="Select"
          showSearch={false}
          showClear={false}
          className="w-16 bg-white border border-[#E0E0E0] rounded-sm disabled:bg-gray-50"
        />
      </div>
    </div>
  );
};

export default Pagination;
