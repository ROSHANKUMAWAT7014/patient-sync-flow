import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ChartCard } from "@/components/ChartCard";
import { DataTable } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { fetchAppointments, type Appointment } from "@/lib/api";
import { Calendar, Search, Plus, Filter } from "lucide-react";


const statusV = (s: string) => {
  if (s === "Confirmed") return "info";
  if (s === "Completed") return "success";
  if (s === "Cancelled") return "destructive";
  return "warning";
};

const AppointmentsPage = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const { data, isLoading, isError, error } = useQuery<Appointment[]>(["appointments"], fetchAppointments, { staleTime: 1000 * 60 * 5 });
  const appointments = data ?? [];
  const filtered = appointments.filter(
    (a) =>
      (filter === "All" || a.status === filter) &&
      (a.patient?.toLowerCase().includes(search.toLowerCase()) || a.doctor?.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Appointments</h1>
          <p className="text-sm text-muted-foreground">Manage and schedule appointments</p>
        </div>
        <button onClick={() => navigate("/book-appointment")} className="flex items-center gap-2 py-2 px-4 rounded-lg stat-gradient-blue text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
          <Plus size={16} /> Book Appointment
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by patient or doctor..."
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-muted/50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-ring/20 text-foreground placeholder:text-muted-foreground" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {["All", "Confirmed", "Pending", "Completed", "Cancelled"].map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-2 rounded-lg text-xs font-medium border transition-all ${filter === f ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/30"}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Calendar quick view */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-3">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <ChartCard title="Appointment List" subtitle={`${filtered.length} appointments`}>
              {isLoading ? (
                <div className="py-10 text-center text-sm text-muted-foreground">Loading appointments...</div>
              ) : isError ? (
                <div className="py-10 text-center text-sm text-destructive">Unable to load appointments. {error instanceof Error ? error.message : "Please try again."}</div>
              ) : appointments.length === 0 ? (
                <div className="py-10 text-center text-sm text-muted-foreground">No appointments scheduled. <button onClick={() => navigate("/book-appointment")} className="text-primary hover:underline font-medium">Book one now</button></div>
              ) : filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-muted-foreground">No appointments match your search.</div>
              ) : (
                <DataTable
                  columns={[
                    { key: "id", label: "ID" },
                    { key: "patient", label: "Patient", render: (r) => <span className="font-medium">{r.patient}</span> },
                    { key: "doctor", label: "Doctor" },
                    { key: "department", label: "Department" },
                    { key: "date", label: "Date" },
                    { key: "time", label: "Time" },
                    { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} variant={statusV(r.status) as any} /> },
                  ]}
                  data={filtered}
                />
              )}
            </ChartCard>
          </motion.div>
        </div>

        {/* Today's quick stats */}
        <div className="space-y-4">
          <div className="glass-card rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Calendar size={18} className="text-primary" />
              <h3 className="font-semibold text-foreground text-sm">Today's Summary</h3>
            </div>
            {[
              { label: "Total", value: "12", color: "text-foreground" },
              { label: "Confirmed", value: "7", color: "text-info" },
              { label: "Pending", value: "3", color: "text-warning" },
              { label: "Completed", value: "2", color: "text-success" },
            ].map((s) => (
              <div key={s.label} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                <span className="text-sm text-muted-foreground">{s.label}</span>
                <span className={`text-sm font-semibold ${s.color}`}>{s.value}</span>
              </div>
            ))}
          </div>

          <div className="glass-card rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Filter size={18} className="text-primary" />
              <h3 className="font-semibold text-foreground text-sm">Quick Actions</h3>
            </div>
            <div className="space-y-2">
              {["View Calendar", "Queue Management", "Export CSV"].map((a) => (
                <button key={a} className="w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-muted/50 text-muted-foreground transition-colors">
                  {a}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppointmentsPage;
