import { useState } from 'react';

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string | null;
  fallback: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Avatar = ({ className = '', src, fallback, size = 'md', ...props }: AvatarProps) => {
  const [hasError, setHasError] = useState(false);

  const sizes = {
    sm: "h-10 w-10 text-sm",
    md: "h-12 w-12 text-[16px]",
    lg: "h-24 w-24 text-[22px]",
  };

  return (
    <div className={`relative flex shrink-0 overflow-hidden rounded-full bg-muted border select-none ${sizes[size]} ${className}`} {...props}>
      {src && !hasError ? (
        <img
          src={src}
          alt="avatar"
          onError={() => setHasError(true)}
          className="aspect-square h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center rounded-full bg-muted text-muted-foreground font-semibold uppercase">
          {fallback.substring(0, 2)}
        </div>
      )}
    </div>
  );
};
