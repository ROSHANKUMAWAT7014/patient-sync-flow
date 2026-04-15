import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import { Bell, Search, Moon, Sun, LogOut, User, ChevronDown, Menu, Activity } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const Navbar = ({ onMobileMenuToggle }: { onMobileMenuToggle?: () => void }) => {
  const { user, logout } = useAuth();
  const { isDark, toggle } = useTheme();
  const navigate = useNavigate();
  const [showProfile, setShowProfile] = useState(false);
  const [showNotif, setShowNotif] = useState(false);

  const notifications = [
    { id: 1, text: "New appointment request from Aarav Kumar", time: "5m ago" },
    { id: 2, text: "Lab report ready for Patient #1234", time: "15m ago" },
    { id: 3, text: "Medicine stock low: Paracetamol", time: "1h ago" },
  ];

  return (
    <header className="h-16 border-b border-border bg-card/80 backdrop-blur-xl sticky top-0 z-20 px-4 lg:px-6 flex items-center justify-between gap-4">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg stat-gradient-blue flex items-center justify-center">
          <Activity className="text-primary-foreground" size={20} />
        </div>
        <span className="font-bold text-lg text-foreground hidden sm:block">MediCare+</span>
      </div>

      {/* Mobile menu */}
      <button onClick={onMobileMenuToggle} className="lg:hidden p-2 rounded-lg hover:bg-muted">
        <Menu size={20} />
      </button>

      {/* Search */}
      <div className="hidden sm:flex items-center flex-1 max-w-md">
        <div className="relative w-full">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            placeholder="Search patients, doctors, appointments..."
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-muted/50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-ring/20 text-foreground placeholder:text-muted-foreground"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Theme toggle */}
        <button onClick={toggle} className="p-2 rounded-lg hover:bg-muted text-muted-foreground transition-colors">
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => { setShowNotif(!showNotif); setShowProfile(false); }}
            className="p-2 rounded-lg hover:bg-muted text-muted-foreground transition-colors relative"
          >
            <Bell size={18} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
          </button>
          {showNotif && (
            <div className="absolute right-0 top-12 w-80 bg-card border border-border rounded-xl shadow-xl p-2 animate-scale-in">
              <h4 className="font-semibold text-sm px-3 py-2 text-foreground">Notifications</h4>
              {notifications.map((n) => (
                <div key={n.id} className="px-3 py-2 hover:bg-muted/50 rounded-lg cursor-pointer transition-colors">
                  <p className="text-sm text-foreground">{n.text}</p>
                  <p className="text-xs text-muted-foreground mt-1">{n.time}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => { setShowProfile(!showProfile); setShowNotif(false); }}
            className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-muted transition-colors"
          >
            <div className="w-8 h-8 rounded-lg stat-gradient-blue flex items-center justify-center">
              <User size={16} className="text-primary-foreground" />
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium text-foreground leading-tight">{user?.name}</p>
              <p className="text-xs text-muted-foreground capitalize">{user?.role}</p>
            </div>
            <ChevronDown size={14} className="hidden md:block text-muted-foreground" />
          </button>
          {showProfile && (
            <div className="absolute right-0 top-12 w-48 bg-card border border-border rounded-xl shadow-xl p-1 animate-scale-in">
              <button
                onClick={() => { setShowProfile(false); navigate("/settings"); }}
                className="w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-muted text-foreground transition-colors"
              >
                Profile Settings
              </button>
              <button
                onClick={() => { logout(); navigate("/login"); }}
                className="w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-destructive/10 text-destructive transition-colors flex items-center gap-2"
              >
                <LogOut size={14} /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
