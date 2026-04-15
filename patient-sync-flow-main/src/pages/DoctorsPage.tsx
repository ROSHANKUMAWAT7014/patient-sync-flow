import { motion } from "framer-motion";
import { DataTable } from "@/components/DataTable";
import { ChartCard } from "@/components/ChartCard";
import { StatusBadge } from "@/components/StatusBadge";
import { Search, Star } from "lucide-react";
import { useState } from "react";

const doctors = [
  { id: "D-001", name: "Dr. Aarti Sharma", specialization: "Cardiology", experience: "12 years", patients: 280, rating: 4.9, status: "Available" },
  { id: "D-002", name: "Dr. Vikram Mehta", specialization: "Neurology", experience: "8 years", patients: 210, rating: 4.7, status: "In Surgery" },
  { id: "D-003", name: "Dr. Neha Kapoor", specialization: "Orthopedics", experience: "15 years", patients: 340, rating: 4.8, status: "Available" },
  { id: "D-004", name: "Dr. Rahul Gupta", specialization: "Pediatrics", experience: "10 years", patients: 190, rating: 4.6, status: "On Leave" },
  { id: "D-005", name: "Dr. Priya Patel", specialization: "Dermatology", experience: "6 years", patients: 150, rating: 4.5, status: "Available" },
];

const statusV = (s: string) => { if (s === "Available") return "success"; if (s === "On Leave") return "warning"; return "info"; };

const DoctorsPage = () => {
  const [search, setSearch] = useState("");
  const filtered = doctors.filter((d) => d.name.toLowerCase().includes(search.toLowerCase()) || d.specialization.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-foreground">Doctors</h1><p className="text-sm text-muted-foreground">Manage doctor profiles and schedules</p></div>
      <div className="relative max-w-sm">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search doctors..."
          className="w-full pl-9 pr-4 py-2 rounded-lg bg-muted/50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-ring/20 text-foreground placeholder:text-muted-foreground" />
      </div>

      {/* Doctor cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((d, i) => (
          <motion.div key={d.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="glass-card rounded-xl p-5 hover:shadow-xl transition-all cursor-pointer">
            <div className="flex items-start justify-between mb-3">
              <div className="w-12 h-12 rounded-xl stat-gradient-blue flex items-center justify-center text-primary-foreground font-bold text-lg">
                {d.name.split(" ").slice(1).map((n) => n[0]).join("")}
              </div>
              <StatusBadge status={d.status} variant={statusV(d.status) as any} />
            </div>
            <h3 className="font-semibold text-foreground">{d.name}</h3>
            <p className="text-sm text-muted-foreground">{d.specialization} • {d.experience}</p>
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/50">
              <span className="text-sm text-muted-foreground">{d.patients} patients</span>
              <span className="flex items-center gap-1 text-sm font-medium text-warning"><Star size={14} fill="currentColor" /> {d.rating}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default DoctorsPage;
