import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  label?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', type = 'text', error, label, ...props }, ref) => {
    return (
      <div className="w-full select-none space-y-2">
        {label && (
          <label className="block text-[15px] font-semibold text-muted-foreground/90">
            {label}
          </label>
        )}
        <input
          type={type}
          className={`flex h-[52px] w-full rounded-xl border border-border/80 bg-background/40 px-4.5 py-3 text-[16px] file:border-0 file:bg-transparent file:text-base file:font-semibold placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary disabled:cursor-not-allowed disabled:opacity-40 transition-all ${
            error ? 'border-destructive focus:ring-destructive focus:border-destructive' : ''
          } ${className}`}
          ref={ref}
          {...props}
        />
        {error && (
          <p className="text-[15px] font-medium text-destructive">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
