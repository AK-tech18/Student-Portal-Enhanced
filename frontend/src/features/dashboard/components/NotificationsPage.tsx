import { useState } from 'react';
import { Card, CardContent } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Spinner } from '../../../components/ui/Spinner';
import { Bell, CheckCircle, Inbox, Trash2, MailOpen, AlertCircle, Info, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  useNotifications, 
  useMarkNotificationReadMutation, 
  useMarkAllNotificationsReadMutation, 
  useDeleteNotificationMutation 
} from '../../../hooks/useStudentData';

export const NotificationsPage = () => {
  const [filter, setFilter] = useState<'all' | 'academic' | 'system' | 'ai'>('all');
  
  const { data: notifications = [], isLoading } = useNotifications();
  const markReadMutation = useMarkNotificationReadMutation();
  const markAllReadMutation = useMarkAllNotificationsReadMutation();
  const deleteMutation = useDeleteNotificationMutation();

  const handleMarkAllRead = async () => {
    try {
      await markAllReadMutation.mutateAsync();
      toast.success('All notifications marked as read.');
    } catch (err: any) {
      toast.error('Failed to mark all as read.');
    }
  };

  const handleToggleRead = async (id: string) => {
    try {
      await markReadMutation.mutateAsync(id);
    } catch (err: any) {
      toast.error('Failed to update notification.');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success('Notification cleared.');
    } catch (err: any) {
      toast.error('Failed to delete notification.');
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Spinner size="lg" className="text-primary" />
      </div>
    );
  }

  const filtered = notifications.filter(
    (n: any) => filter === 'all' || n.category === filter
  );

  const getCategoryIcon = (cat: string) => {
    if (cat === 'academic') return <AlertCircle className="h-4 w-4 text-amber-400" />;
    if (cat === 'ai') return <Sparkles className="h-4 w-4 text-primary" />;
    return <Info className="h-4 w-4 text-blue-400" />;
  };

  return (
    <div className="w-full max-w-[1400px] mx-auto space-y-8 select-none pb-12">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border/40 pb-6">
        <div className="space-y-2">
          <h2 className="text-[34px] font-bold tracking-tight text-foreground flex items-center space-x-3">
            <Bell className="h-8 w-8 text-primary animate-pulse" />
            <span>Workspace Inbox</span>
          </h2>
          <p className="text-[17px] text-muted-foreground">Monitor system alerts, academic reminders, and advisor updates</p>
        </div>
        
        {notifications.some((n: any) => !n.read) && (
          <Button onClick={handleMarkAllRead} className="h-[52px] px-6 text-[16px] rounded-xl font-bold">
            <CheckCircle className="h-5 w-5 mr-2" />
            Mark all read
          </Button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex bg-secondary border border-border/60 rounded-xl p-1.5 w-fit select-none relative z-10">
        {[
          { id: 'all', label: 'All Inbox' },
          { id: 'academic', label: 'Academics' },
          { id: 'ai', label: 'Advisor AI' },
          { id: 'system', label: 'System' }
        ].map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as any)}
              className={`relative px-6 py-2.5 rounded-lg text-[15px] font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                active ? 'text-foreground font-bold' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {active && (
                <motion.div
                  layoutId="activeNotificationTab"
                  className="absolute inset-0 bg-accent border border-border/40 rounded-lg -z-10 shadow-sm"
                  transition={{ type: 'spring', damping: 20, stiffness: 200 }}
                />
              )}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Feed List */}
      <div className="space-y-6">
        <AnimatePresence mode="wait">
          {filtered.length > 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {filtered.map((item: any) => (
                <Card
                  key={item.id}
                  className={`border-border hover:border-primary/40 hover:shadow-premium bg-card/60 hover:bg-card/90 transition-all duration-200 ${
                    !item.read ? 'border-primary/20 bg-secondary/40' : ''
                  }`}
                >
                  <CardContent className="p-8 sm:p-10 flex gap-6 items-start">
                    {/* Icon Column */}
                    <div className="shrink-0">
                      <div className="h-12 w-12 rounded-xl border border-border/60 bg-secondary flex items-center justify-center">
                        {getCategoryIcon(item.category)}
                      </div>
                    </div>

                    {/* Content Column */}
                    <div className="flex-1 min-w-0 space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <h4 className={`text-[20px] font-semibold text-foreground leading-snug flex items-center gap-2.5`}>
                          {!item.read && <span className="h-2.5 w-2.5 rounded-full bg-primary shrink-0 inline-block animate-pulse" />}
                          {item.title}
                        </h4>
                        <span className="text-[14px] text-muted-foreground/80 font-medium shrink-0">{item.time}</span>
                      </div>
                      <p className="text-[16px] text-muted-foreground/80 leading-relaxed">{item.message}</p>
                    </div>

                    {/* Actions Column */}
                    <div className="shrink-0 flex items-center space-x-2 select-none pt-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleToggleRead(item.id)}
                        className="action-btn border border-border/80 hover:bg-muted/30"
                        title={item.read ? 'Mark as Unread' : 'Mark as Read'}
                      >
                        <MailOpen />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(item.id)}
                        className="action-btn text-destructive hover:bg-destructive/10 border border-border/80 hover:border-destructive/30"
                        title="Delete Alert"
                      >
                        <Trash2 />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          ) : (
            <div className="py-24 text-center text-xs text-muted-foreground/80 space-y-4 border border-dashed border-border/80 rounded-2xl max-w-md mx-auto my-12 p-8">
              <Inbox className="h-14 w-14 text-muted-foreground/30 mx-auto" />
              <div className="space-y-2">
                <p className="font-extrabold text-[20px] text-foreground">Clean Inbox</p>
                <p className="text-[15px] leading-relaxed text-muted-foreground/80">No active notification logs found in this category.</p>
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>
      
    </div>
  );
};
export default NotificationsPage;
