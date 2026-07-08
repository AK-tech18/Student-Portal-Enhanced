import React from "react";
import { Search } from "lucide-react";

export interface SearchInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  onSearch?: (value: string) => void;
}

export const SearchInput = React.forwardRef<
  HTMLInputElement,
  SearchInputProps
>(({ className = "", onChange, onSearch, ...props }, ref) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && onSearch) {
      onSearch(e.currentTarget.value);
    }
  };

  return (
    <div className="relative w-full">
      {/* Search Icon */}
      <Search
        size={18}
        strokeWidth={2}
        className="
          absolute
          left-6
          top-1/2
          -translate-y-1/2
          text-slate-500
          pointer-events-none
          z-10
        "
      />

      {/* Search Input */}
      <input
        ref={ref}
        type="text"
        onChange={onChange}
        onKeyDown={handleKeyDown}
        {...props}
        className={`
          w-full
          h-14
          rounded-2xl
          border
          border-slate-700/70
          bg-[#171B22]
          pl-16
          pr-5

          text-[15px]
          font-medium
          leading-none

          text-white
          placeholder:text-slate-500
          placeholder:font-medium
          placeholder:tracking-wide

          outline-none
          transition-all
          duration-300

          focus:border-emerald-500
          focus:ring-4
          focus:ring-emerald-500/10

          disabled:opacity-50
          disabled:cursor-not-allowed

          ${className}
        `}
      />
    </div>
  );
});

SearchInput.displayName = "SearchInput";