import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ChartCard } from "@/components/ChartCard";
import { DataTable } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { StatCard } from "@/components/StatCard";
import { useToast } from "@/hooks/use-toast";
import { Search, Plus, AlertTriangle, Package } from "lucide-react";
import { addMedicine, fetchMedicines, type Medicine } from "@/lib/api";

const statusV = (s: string) => {
  if (s === "In Stock") return "success";
  if (s === "Low Stock") return "warning";
  if (s === "Critical") return "destructive";
  return "default";
};

const PharmacyPage = () => {
  const [search, setSearch] = useState("");
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { data: medicines = [], isLoading } = useQuery<Medicine[]>(["medicines"], fetchMedicines, { staleTime: 1000 * 60 * 5 });
  const filtered = medicines.filter((m) => m.name.toLowerCase().includes(search.toLowerCase()));

  const handleAddMedicine = async () => {
    const name = window.prompt("Medicine name:");
    const category = window.prompt("Category:");
    const stock = Number(window.prompt("Stock quantity:"));
    const supplier = window.prompt("Supplier:");
    const expiry = window.prompt("Expiry date (e.g. Dec 2026):");
    const status = window.prompt("Status (In Stock / Low Stock / Critical / Out of Stock):");

    if (!name || !category || !stock || !supplier || !expiry || !status) {
      toast({ title: "Incomplete details", description: "Please fill in every field.", variant: "destructive" });
      return;
    }

    try {
      await addMedicine({ name, category, stock, supplier, expiry, status });
      queryClient.invalidateQueries(["medicines"]);
      toast({ title: "Medicine added", description: `${name} has been added to inventory.` });
    } catch (error) {
      toast({ title: "Error", description: error instanceof Error ? error.message : "Failed to add medicine", variant: "destructive" });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Pharmacy</h1>
          <p className="text-sm text-muted-foreground">Manage medicine inventory and supplies</p>
        </div>
        <button onClick={handleAddMedicine} className="flex items-center gap-2 py-2 px-4 rounded-lg stat-gradient-green text-secondary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
          <Plus size={16} /> Add Medicine
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Medicines" value={medicines.length.toString()} icon={Package} gradient="blue" />
        <StatCard title="Low Stock Items" value={medicines.filter((m) => m.status === "Low Stock").length.toString()} change="Needs reorder" changeType="down" icon={AlertTriangle} gradient="orange" />
        <StatCard title="Out of Stock" value={medicines.filter((m) => m.status === "Out of Stock").length.toString()} change="Critical" changeType="down" icon={AlertTriangle} gradient="red" />
        <StatCard title="Expiring Soon" value={medicines.filter((m) => m.expiry.includes("2026")).length.toString()} change="Within 30 days" changeType="down" icon={AlertTriangle} gradient="purple" />
      </div>

      <div className="relative max-w-sm">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search medicines..."
          className="w-full pl-9 pr-4 py-2 rounded-lg bg-muted/50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-ring/20 text-foreground placeholder:text-muted-foreground" />
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <ChartCard title="Inventory" subtitle={`${filtered.length} items`}>
          {isLoading ? (
            <div className="py-10 text-center text-sm text-muted-foreground">Loading inventory...</div>
          ) : (
            <DataTable
              columns={[
                { key: "id", label: "ID" },
                { key: "name", label: "Medicine", render: (r) => <span className="font-medium">{r.name}</span> },
                { key: "category", label: "Category" },
                { key: "stock", label: "Stock", render: (r) => <span className={r.stock < 50 ? "text-destructive font-semibold" : ""}>{r.stock}</span> },
                { key: "supplier", label: "Supplier" },
                { key: "expiry", label: "Expiry" },
                { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} variant={statusV(r.status) as any} /> },
              ]}
              data={filtered}
            />
          )}
        </ChartCard>
      </motion.div>
    </div>
  );
};

export default PharmacyPage;
