import React from 'react';
import { AlertCircle, FolderOpen } from 'lucide-react';
import { Button } from './Button';

interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  actionText?: string;
  onAction?: () => void;
}

export const EmptyState = ({
  className = '',
  title = 'No records found',
  description = 'There is no data to display at this moment.',
  actionText,
  onAction,
  ...props
}: EmptyStateProps) => {
  return (
    <div className={`flex flex-col items-center justify-center p-8 text-center border border-dashed rounded-lg space-y-4 bg-muted/10 ${className}`} {...props}>
      <FolderOpen className="h-12 w-12 text-muted-foreground/60" />
      <div className="space-y-1">
        <h3 className="font-semibold text-lg text-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground max-w-sm">{description}</p>
      </div>
      {actionText && onAction && (
        <Button onClick={onAction} variant="outline" size="sm">
          {actionText}
        </Button>
      )}
    </div>
  );
};

interface ErrorStateProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  retryText?: string;
  onRetry?: () => void;
}

export const ErrorState = ({
  className = '',
  title = 'Something went wrong',
  description = 'An error occurred while loading this section. Please try again.',
  retryText = 'Retry',
  onRetry,
  ...props
}: ErrorStateProps) => {
  return (
    <div className={`flex flex-col items-center justify-center p-8 text-center border border-destructive/20 rounded-lg space-y-4 bg-destructive/5 ${className}`} {...props}>
      <AlertCircle className="h-12 w-12 text-destructive/80" />
      <div className="space-y-1">
        <h3 className="font-semibold text-lg text-destructive">{title}</h3>
        <p className="text-sm text-muted-foreground max-w-sm">{description}</p>
      </div>
      {onRetry && (
        <Button onClick={onRetry} variant="destructive" size="sm">
          {retryText}
        </Button>
      )}
    </div>
  );
};
