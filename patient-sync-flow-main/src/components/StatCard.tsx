import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "up" | "down";
  icon: LucideIcon;
  gradient: "blue" | "green" | "orange" | "red" | "purple";
}

const gradientMap = {
  blue: "stat-gradient-blue",
  green: "stat-gradient-green",
  orange: "stat-gradient-orange",
  red: "stat-gradient-red",
  purple: "stat-gradient-purple",
};

export const StatCard = ({ title, value, change, changeType, icon: Icon, gradient }: StatCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="glass-card rounded-xl p-5 hover:shadow-xl transition-all duration-300 group"
  >
    <div className="flex items-start justify-between">
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground font-medium">{title}</p>
        <p className="text-2xl font-bold text-foreground">{value}</p>
        {change && (
          <p className={`text-xs font-medium ${changeType === "up" ? "text-success" : "text-destructive"}`}>
            {changeType === "up" ? "↑" : "↓"} {change}
          </p>
        )}
      </div>
      <div className={`${gradientMap[gradient]} p-3 rounded-xl text-primary-foreground group-hover:scale-110 transition-transform`}>
        <Icon size={22} />
      </div>
    </div>
  </motion.div>
);
