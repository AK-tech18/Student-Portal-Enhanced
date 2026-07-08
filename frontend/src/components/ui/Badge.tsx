import React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'destructive' | 'success';
}

export const Badge = ({ className = '', variant = 'primary', children, ...props }: BadgeProps) => {
  const baseStyle = "inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider transition-all select-none";
  
  const variants = {
    primary: "bg-primary/10 text-primary border border-primary/20",
    secondary: "bg-secondary/70 text-secondary-foreground border border-border/60",
    outline: "text-muted-foreground border border-border bg-background/20",
    destructive: "bg-destructive/10 text-destructive-400 border border-destructive/25",
    success: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/25",
  };

  return (
    <div className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </div>
  );
};
