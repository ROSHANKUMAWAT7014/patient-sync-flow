import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { StatusBadge } from "@/components/StatusBadge";
import { useToast } from "@/hooks/use-toast";
import { Siren, Phone, Clock, AlertTriangle } from "lucide-react";
import { createEmergency, fetchEmergencies, type Emergency } from "@/lib/api";

const priorityV = (p: string) => { if (p === "Critical") return "destructive"; if (p === "High") return "warning"; return "info"; };

const EmergencyPage = () => {
  const [adding, setAdding] = useState(false);
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { data: emergencies = [], isLoading } = useQuery<Emergency[]>(["emergencies"], fetchEmergencies, { staleTime: 1000 * 60 * 5 });

  const handleNewEmergency = async () => {
    const patient = window.prompt("Patient name:");
    const age = Number(window.prompt("Patient age:"));
    const type = window.prompt("Emergency type:");
    const priority = window.prompt("Priority (Critical / High / Medium):");

    if (!patient || !age || !type || !priority) {
      toast({ title: "Incomplete details", description: "Please enter all emergency fields.", variant: "destructive" });
      return;
    }

    setAdding(true);
    try {
      await createEmergency({ patient, age, type, priority, status: priority === "Critical" ? "In Treatment" : "Waiting" });
      queryClient.invalidateQueries(["emergencies"]);
      toast({ title: "Emergency added", description: `${patient} was added to the emergency queue.` });
    } catch (error) {
      toast({ title: "Error", description: error instanceof Error ? error.message : "Failed to add emergency", variant: "destructive" });
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Emergency</h1>
          <p className="text-sm text-muted-foreground">Live emergency queue and registration</p>
        </div>
        <button onClick={handleNewEmergency} disabled={adding} className="flex items-center gap-2 py-2 px-4 rounded-lg stat-gradient-red text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity animate-pulse-soft disabled:opacity-50 disabled:cursor-not-allowed">
          <Siren size={16} /> {adding ? "Adding..." : "New Emergency"}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Active Cases", value: emergencies.length.toString(), icon: AlertTriangle, color: "stat-gradient-red" },
          { label: "Avg Wait", value: "6 min", icon: Clock, color: "stat-gradient-orange" },
          { label: "Ambulances", value: "2 en route", icon: Phone, color: "stat-gradient-blue" },
        ].map((s) => (
          <div key={s.label} className="glass-card rounded-xl p-5 flex items-center gap-4">
            <div className={`${s.color} p-3 rounded-xl text-primary-foreground`}><s.icon size={22} /></div>
            <div>
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className="text-xl font-bold text-foreground">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        {isLoading ? (
          <div className="py-10 text-center text-sm text-muted-foreground">Loading emergency cases...</div>
        ) : emergencies.map((e, i) => (
          <motion.div key={e.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
            className={`glass-card rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${e.priority === "Critical" ? "border-l-4 border-l-destructive" : ""}`}>
            <div className="flex items-center gap-4">
              <div className="text-center">
                <p className="text-xs text-muted-foreground">{e.time}</p>
              </div>
              <div>
                <p className="font-semibold text-foreground">{e.patient} <span className="text-muted-foreground font-normal text-sm">({e.age}y)</span></p>
                <p className="text-sm text-muted-foreground">{e.type}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge status={e.priority} variant={priorityV(e.priority) as any} />
              <StatusBadge status={e.status} variant={e.status === "In Treatment" ? "info" : "warning"} />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default EmergencyPage;
