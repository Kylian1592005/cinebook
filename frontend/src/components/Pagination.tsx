type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  return (
    <>
      {totalPages > 1 && (
        <div className="flex items-center justify-between rounded-xl border border-base-200 bg-base-100 px-4 py-3 shadow-md">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
            className="btn btn-sm btn-outline btn-primary disabled:opacity-40"
          >
            Previous
          </button>

          <span className="text-sm font-medium text-base-content/80">
            Page {currentPage} of {totalPages}
          </span>

          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
            className="btn btn-sm btn-outline btn-primary disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </>
  );
}
