import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ChartCard } from "@/components/ChartCard";
import { DataTable } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { useToast } from "@/hooks/use-toast";
import { createPatient, fetchPatients, type Patient } from "@/lib/api";
import { Search, Plus, Download } from "lucide-react";

const statusV = (s: string) => {
  if (s === "Admitted") return "info";
  if (s === "Discharged") return "success";
  if (s === "Outpatient") return "default";
  return "warning";
};

const PatientsPage = () => {
  const [search, setSearch] = useState("");
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { data: patients = [], isLoading } = useQuery<Patient[]>(["patients"], fetchPatients, { staleTime: 1000 * 60 * 5 });
  const filtered = patients.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.id.toLowerCase().includes(search.toLowerCase()));

  const handleExport = () => {
    const csv = ["ID,Name,Age,Gender,Blood,Phone,Status,Last Visit", ...patients.map((p) => `${p.id},${p.name},${p.age},${p.gender},${p.blood},${p.phone},${p.status},${p.lastVisit}`)].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "patients.csv";
    link.click();
    URL.revokeObjectURL(url);
    toast({ title: "Export ready", description: "Patient list has been exported." });
  };

  const handleAddPatient = async () => {
    const name = window.prompt("Enter patient full name:");
    if (!name) return;
    const age = Number(window.prompt("Enter patient age:"));
    const gender = window.prompt("Enter patient gender:");
    const phone = window.prompt("Enter patient phone number:");
    const blood = window.prompt("Enter blood group:");
    const status = window.prompt("Enter status (Admitted/Outpatient/Discharged):");

    if (!name || !age || !gender || !phone || !blood || !status) {
      toast({ title: "Incomplete details", description: "All fields are required.", variant: "destructive" });
      return;
    }

    try {
      await createPatient({ name, age, gender, phone, blood, status });
      queryClient.invalidateQueries(["patients"]);
      toast({ title: "Patient added", description: `${name} has been added to the patient list.` });
    } catch (error) {
      toast({ title: "Error", description: error instanceof Error ? error.message : "Failed to add patient", variant: "destructive" });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Patients</h1>
          <p className="text-sm text-muted-foreground">Manage patient records and information</p>
        </div>
        <div className="flex gap-2">
          <button onClick={handleExport} className="flex items-center gap-2 py-2 px-4 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors">
            <Download size={16} /> Export
          </button>
          <button onClick={handleAddPatient} className="flex items-center gap-2 py-2 px-4 rounded-lg stat-gradient-blue text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
            <Plus size={16} /> Add Patient
          </button>
        </div>
      </div>

      <div className="relative max-w-sm">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search patients..."
          className="w-full pl-9 pr-4 py-2 rounded-lg bg-muted/50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-ring/20 text-foreground placeholder:text-muted-foreground" />
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <ChartCard title="Patient Records" subtitle={`${filtered.length} patients`}>
          {isLoading ? (
            <div className="py-10 text-center text-sm text-muted-foreground">Loading patients...</div>
          ) : (
            <DataTable
              columns={[
                { key: "id", label: "ID" },
                { key: "name", label: "Name", render: (r) => <span className="font-medium">{r.name}</span> },
                { key: "age", label: "Age" },
                { key: "gender", label: "Gender" },
                { key: "blood", label: "Blood" },
                { key: "phone", label: "Phone" },
                { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} variant={statusV(r.status) as any} /> },
                { key: "lastVisit", label: "Last Visit" },
              ]}
              data={filtered}
            />
          )}
        </ChartCard>
      </motion.div>
    </div>
  );
};

export default PatientsPage;
