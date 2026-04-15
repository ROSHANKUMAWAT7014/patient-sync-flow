import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import {
  LayoutDashboard, Calendar, Users, Stethoscope, Pill, CreditCard,
  BedDouble, Siren, BarChart3, Settings, ChevronLeft, ChevronRight,
  Activity, FileText, Bell, ClipboardList, Package, Heart
} from "lucide-react";

const roleMenus: Record<string, { label: string; icon: any; path: string }[]> = {
  doctor: [
    { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { label: "Today's Patients", icon: ClipboardList, path: "/appointments" },
    { label: "Patient History", icon: Users, path: "/patients" },
    { label: "Analytics", icon: BarChart3, path: "/analytics" },
    { label: "Notifications", icon: Bell, path: "/notifications" },
    { label: "Settings", icon: Settings, path: "/settings" },
  ],
  patient: [
    { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { label: "Appointments", icon: Calendar, path: "/appointments" },
    { label: "Reports", icon: Activity, path: "/reports" },
    { label: "Billing", icon: CreditCard, path: "/billing" },
    { label: "Health Timeline", icon: Heart, path: "/timeline" },
    { label: "Notifications", icon: Bell, path: "/notifications" },
    { label: "Settings", icon: Settings, path: "/settings" },
  ],
  receptionist: [
    { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { label: "Appointments", icon: Calendar, path: "/appointments" },
    { label: "Patients", icon: Users, path: "/patients" },
    { label: "Billing", icon: CreditCard, path: "/billing" },
    { label: "Bed Management", icon: BedDouble, path: "/beds" },
    { label: "Emergency", icon: Siren, path: "/emergency" },
    { label: "Notifications", icon: Bell, path: "/notifications" },
  ],
  pharmacist: [
    { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { label: "Inventory", icon: Package, path: "/pharmacy" },
    { label: "Billing", icon: CreditCard, path: "/billing" },
    { label: "Notifications", icon: Bell, path: "/notifications" },
    { label: "Settings", icon: Settings, path: "/settings" },
  ],
};

export const AppSidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const { user } = useAuth();
  const location = useLocation();
  const menu = roleMenus[(user?.role as keyof typeof roleMenus) ?? "patient"] || roleMenus.patient;

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 260 }}
      transition={{ duration: 0.2 }}
      className="h-screen sticky top-0 bg-sidebar border-r border-sidebar-border flex flex-col z-30"
    >
      {/* Logo */}
      <div className="h-16 flex items-center px-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-9 h-9 rounded-lg stat-gradient-blue flex items-center justify-center flex-shrink-0">
            <Activity className="text-primary-foreground" size={20} />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="font-bold text-lg text-sidebar-foreground whitespace-nowrap"
              >
                MediCare+
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {menu.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200
                ${isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-md"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                }`}
            >
              <item.icon size={20} className="flex-shrink-0" />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          );
        })}
      </nav>

      {/* Collapse Toggle */}
      <div className="p-3 border-t border-sidebar-border">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center py-2 rounded-lg hover:bg-sidebar-accent text-sidebar-foreground transition-colors"
        >
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>
    </motion.aside>
  );
};
