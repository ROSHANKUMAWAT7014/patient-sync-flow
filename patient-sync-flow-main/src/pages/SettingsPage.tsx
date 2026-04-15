import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import { useToast } from "@/hooks/use-toast";
import { updatePassword, updateProfile } from "@/lib/api";
import { User, Bell, Shield, Palette } from "lucide-react";

const SettingsPage = () => {
  const { user, updateUser } = useAuth();
  const { isDark, toggle } = useTheme();
  const { toast } = useToast();
  const [tab, setTab] = useState("profile");
  const [fullName, setFullName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState("+1 234-567-8900");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Shield },
    { id: "appearance", label: "Appearance", icon: Palette },
  ];

  const handleSaveProfile = async () => {
    const activeEmail = user?.email || email;
    if (!activeEmail || !fullName) {
      toast({ title: "Missing info", description: "Name and email are required.", variant: "destructive" });
      return;
    }

    try {
      await updateProfile(activeEmail, fullName, phone);
      if (user) {
        updateUser({ ...user, name: fullName, email: activeEmail, phone, avatar: user.avatar });
      }
      toast({ title: "Profile saved", description: "Your profile has been updated." });
    } catch (error) {
      toast({ title: "Error", description: error instanceof Error ? error.message : "Unable to save profile", variant: "destructive" });
    }
  };

  const handleUpdatePassword = async () => {
    const activeEmail = user?.email || email;
    if (!activeEmail || !currentPassword || !newPassword) {
      toast({ title: "Missing password", description: "Current and new password are required.", variant: "destructive" });
      return;
    }

    try {
      await updatePassword(activeEmail, currentPassword, newPassword);
      toast({ title: "Password updated", description: "Your password has been changed." });
      setCurrentPassword("");
      setNewPassword("");
    } catch (error) {
      toast({ title: "Error", description: error instanceof Error ? error.message : "Unable to update password", variant: "destructive" });
    }
  };

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-foreground">Settings</h1><p className="text-sm text-muted-foreground">Manage your account preferences</p></div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Tabs */}
        <div className="lg:w-56 flex lg:flex-col gap-1 overflow-x-auto">
          {tabs.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${tab === t.id ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted/50"}`}>
              <t.icon size={16} /> {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 glass-card rounded-xl p-6">
          {tab === "profile" && (
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Profile Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Full Name</label>
                  <input value={fullName} onChange={(event) => setFullName(event.target.value)} className="w-full px-4 py-2.5 rounded-lg bg-muted/50 border border-border text-sm text-foreground" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
                  <input value={email} disabled className="w-full px-4 py-2.5 rounded-lg bg-muted/50 border border-border text-sm text-foreground cursor-not-allowed" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Phone</label>
                  <input value={phone} onChange={(event) => setPhone(event.target.value)} className="w-full px-4 py-2.5 rounded-lg bg-muted/50 border border-border text-sm text-foreground" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Role</label>
                  <input value={user?.role || ""} disabled className="w-full px-4 py-2.5 rounded-lg bg-muted/50 border border-border text-sm text-muted-foreground capitalize" />
                </div>
              </div>
              <button onClick={handleSaveProfile} className="py-2 px-4 rounded-lg stat-gradient-blue text-primary-foreground text-sm font-medium">Save Changes</button>
            </div>
          )}
          {tab === "appearance" && (
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Appearance</h3>
              <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                <div><p className="font-medium text-foreground">Dark Mode</p><p className="text-sm text-muted-foreground">Toggle between light and dark theme</p></div>
                <button onClick={toggle} className={`w-12 h-6 rounded-full transition-colors ${isDark ? "bg-primary" : "bg-muted"} relative`}>
                  <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-card shadow transition-transform ${isDark ? "translate-x-6" : "translate-x-0.5"}`} />
                </button>
              </div>
            </div>
          )}
          {tab === "notifications" && (
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Notification Preferences</h3>
              {["Email Notifications", "SMS Alerts", "Push Notifications", "Appointment Reminders"].map((n) => (
                <div key={n} className="flex items-center justify-between p-3 rounded-lg border border-border">
                  <span className="text-sm text-foreground">{n}</span>
                  <button className="w-10 h-5 rounded-full bg-primary relative"><span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-card shadow" /></button>
                </div>
              ))}
            </div>
          )}
          {tab === "security" && (
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Security</h3>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Current Password</label>
                <input type="password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} className="w-full px-4 py-2.5 rounded-lg bg-muted/50 border border-border text-sm text-foreground" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">New Password</label>
                <input type="password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} className="w-full px-4 py-2.5 rounded-lg bg-muted/50 border border-border text-sm text-foreground" />
              </div>
              <button onClick={handleUpdatePassword} className="py-2 px-4 rounded-lg stat-gradient-blue text-primary-foreground text-sm font-medium">Update Password</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
