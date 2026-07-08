import { WifiOff, RefreshCw } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { motion } from 'framer-motion';

export const OfflinePage = () => {
  const handleReload = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6 select-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center space-y-6 max-w-md border rounded-2xl p-8 bg-card shadow-xl"
      >
        <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-destructive/10 text-destructive mb-2">
          <WifiOff className="h-10 w-10 animate-pulse" />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight">You are Offline</h1>
        <p className="text-muted-foreground text-sm leading-relaxed">
          It looks like you've lost connection to the internet. Please check your network cables, Wi-Fi configuration, or router status and try again.
        </p>
        <Button onClick={handleReload} variant="primary" className="mx-auto flex items-center gap-2">
          <RefreshCw className="h-4 w-4" />
          <span>Try Reconnecting</span>
        </Button>
      </motion.div>
    </div>
  );
};
export default OfflinePage;
