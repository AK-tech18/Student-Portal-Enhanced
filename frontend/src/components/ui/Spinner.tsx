import React from 'react';

export interface SpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg';
}

export const Spinner = ({ className = '', size = 'md', ...props }: SpinnerProps) => {
  const sizes = {
    sm: "h-4 w-4 border-2",
    md: "h-8 w-8 border-3",
    lg: "h-12 w-12 border-4",
  };

  return (
    <div
      className={`animate-spin rounded-full border-muted-foreground/30 border-t-primary ${sizes[size]} ${className}`}
      {...props}
    />
  );
};

export const Loader = ({ className = '', message = 'Loading...', ...props }: React.HTMLAttributes<HTMLDivElement> & { message?: string }) => {
  return (
    <div className={`flex flex-col items-center justify-center space-y-4 p-8 ${className}`} {...props}>
      <Spinner size="lg" className="text-primary" />
      {message && <p className="text-sm text-muted-foreground animate-pulse">{message}</p>}
    </div>
  );
};
