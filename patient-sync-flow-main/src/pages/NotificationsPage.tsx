import { motion } from "framer-motion";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CheckCircle, Calendar, CreditCard, Pill } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { fetchNotifications, markNotificationsRead, type Notification } from "@/lib/api";

const typeColor = (t: string) => {
  if (t === "success") return "bg-success/10 text-success";
  if (t === "warning") return "bg-warning/10 text-warning";
  if (t === "destructive") return "bg-destructive/10 text-destructive";
  return "bg-info/10 text-info";
};

const iconMap: Record<string, React.ComponentType<{ size?: number }>> = {
  calendar: Calendar,
  "credit-card": CreditCard,
  pill: Pill,
  "check-circle": CheckCircle,
};

const NotificationsPage = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { data, isLoading, isError, error } = useQuery<Notification[]>(["notifications"], fetchNotifications, { staleTime: 1000 * 60 * 5 });
  const notifications = data ?? [];
  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkAll = async () => {
    try {
      await markNotificationsRead();
      queryClient.invalidateQueries(["notifications"]);
      toast({ title: "Notifications updated", description: "All notifications are now marked as read." });
    } catch (error) {
      toast({ title: "Error", description: error instanceof Error ? error.message : "Unable to update notifications", variant: "destructive" });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-foreground">Notifications</h1><p className="text-sm text-muted-foreground">{unreadCount} unread notifications</p></div>
        <button onClick={handleMarkAll} className="text-sm text-primary hover:underline">Mark all as read</button>
      </div>

      <div className="space-y-3">
        {isLoading ? (
          <div className="py-10 text-center text-sm text-muted-foreground">Loading notifications...</div>
        ) : isError ? (
          <div className="py-10 text-center text-sm text-destructive">Unable to load notifications. {error instanceof Error ? error.message : "Please try again."}</div>
        ) : notifications.length === 0 ? (
          <div className="py-10 text-center text-sm text-muted-foreground">No notifications at this time.</div>
        ) : (
          notifications.map((n, i) => {
            const Icon = iconMap[n.icon] ?? CheckCircle;
            return (
              <motion.div key={n.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                className={`glass-card rounded-xl p-4 flex items-start gap-4 cursor-pointer hover:shadow-md transition-all ${!n.read ? "border-l-4 border-l-primary" : ""}`}>
                <div className={`p-2 rounded-lg ${typeColor(n.type)}`}><Icon size={18} /></div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className={`text-sm font-semibold text-foreground ${!n.read ? "" : "opacity-70"}`}>{n.title}</h3>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">{n.time}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{n.desc}</p>
                </div>
                {!n.read && <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-2" />}
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;
