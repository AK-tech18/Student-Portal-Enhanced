import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { Button } from './ui/Button';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an unhandled exception:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  private handleGoHome = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/dashboard';
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen bg-background flex items-center justify-center p-6 text-center select-none">
          <div className="max-w-md w-full border rounded-2xl bg-card p-8 shadow-xl space-y-6">
            <div className="h-16 w-16 bg-destructive/10 border border-destructive/20 text-destructive rounded-full flex items-center justify-center mx-auto">
              <AlertTriangle className="h-9 w-9 animate-bounce" />
            </div>

            <div className="space-y-2">
              <h1 className="text-xl font-bold text-foreground">Something went wrong</h1>
              <p className="text-sm text-muted-foreground leading-relaxed">
                An unexpected error occurred in the application. Please try reloading the page or return to the main dashboard.
              </p>
              {this.state.error && (
                <div className="mt-2 text-left max-h-[100px] overflow-y-auto bg-muted/30 border p-3 rounded-lg text-xs font-mono text-muted-foreground select-text">
                  <strong>Error:</strong> {this.state.error.message}
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <Button
                variant="outline"
                className="w-full flex items-center justify-center gap-2"
                onClick={this.handleGoHome}
              >
                <Home className="h-4 w-4" />
                <span>Go to Dashboard</span>
              </Button>
              <Button
                variant="primary"
                className="w-full flex items-center justify-center gap-2"
                onClick={this.handleReset}
              >
                <RefreshCw className="h-4 w-4" />
                <span>Reload Page</span>
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
export default ErrorBoundary;
