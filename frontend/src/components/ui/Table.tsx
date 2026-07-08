import React from 'react';

export const Table = ({ className = '', children, ...props }: React.HTMLAttributes<HTMLTableElement>) => (
  <div className="relative w-full overflow-auto rounded-2xl border border-border/60 bg-card/30 backdrop-blur-sm shadow-sm select-none">
    <table className={`w-full caption-bottom text-sm border-collapse ${className}`} {...props}>
      {children}
    </table>
  </div>
);

export const TableHeader = ({ className = '', children, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) => (
  <thead className={`bg-muted/20 border-b border-border/60 [&_tr]:border-b-0 ${className}`} {...props}>
    {children}
  </thead>
);

export const TableBody = ({ className = '', children, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) => (
  <tbody className={`[&_tr:last-child]:border-0 divide-y divide-border/40 ${className}`} {...props}>
    {children}
  </tbody>
);

export const TableRow = ({ className = '', children, ...props }: React.HTMLAttributes<HTMLTableRowElement>) => (
  <tr className={`border-b border-border/40 transition-all duration-150 hover:bg-accent/40 hover:text-foreground data-[state=selected]:bg-muted/30 ${className}`} {...props}>
    {children}
  </tr>
);

export const TableHead = ({ className = '', children, ...props }: React.ThHTMLAttributes<HTMLTableCellElement>) => (
  <th className={`h-14 px-6 text-left align-middle font-bold text-[16px] text-muted-foreground/90 tracking-wide ${className}`} {...props}>
    {children}
  </th>
);

export const TableCell = ({ className = '', children, ...props }: React.TdHTMLAttributes<HTMLTableCellElement>) => (
  <td className={`py-5 px-6 align-middle text-[16px] text-foreground/90 ${className}`} {...props}>
    {children}
  </td>
);

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export const Pagination = ({ currentPage, totalPages, onPageChange, className = '' }: PaginationProps) => {
  return (
    <div className={`flex items-center justify-between px-2 py-4 select-none ${className}`}>
      <span className="text-xs text-muted-foreground/80 font-medium">
        Page {currentPage} of {totalPages || 1}
      </span>
      <div className="flex items-center space-x-2">
        <button
          className="inline-flex items-center justify-center rounded-xl border border-border/80 bg-background/50 text-xs font-semibold h-8 px-3 hover:bg-accent hover:text-accent-foreground transition-colors disabled:opacity-40 disabled:pointer-events-none"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
        >
          Previous
        </button>
        <button
          className="inline-flex items-center justify-center rounded-xl border border-border/80 bg-background/50 text-xs font-semibold h-8 px-3 hover:bg-accent hover:text-accent-foreground transition-colors disabled:opacity-40 disabled:pointer-events-none"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages || totalPages === 0}
        >
          Next
        </button>
      </div>
    </div>
  );
};
