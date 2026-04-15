import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ChartCard } from "@/components/ChartCard";
import { StatCard } from "@/components/StatCard";
import { DataTable } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { useToast } from "@/hooks/use-toast";
import { CreditCard, IndianRupee, FileText, Plus, Search, TrendingUp } from "lucide-react";
import { createInvoice, fetchBilling, type Invoice } from "@/lib/api";

const statusV = (s: string) => { if (s === "Paid") return "success"; if (s === "Overdue") return "destructive"; return "warning"; };

const BillingPage = () => {
  const [search, setSearch] = useState("");
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { data: invoices = [], isLoading } = useQuery<Invoice[]>(["billing"], fetchBilling, { staleTime: 1000 * 60 * 5 });
  const filtered = invoices.filter((i) => i.patient.toLowerCase().includes(search.toLowerCase()));

  const handleCreateInvoice = async () => {
    const patient = window.prompt("Invoice patient name:");
    const amount = window.prompt("Invoice amount (example: ₹1,000):");
    const method = window.prompt("Payment method (Cash / Credit Card / Insurance):");
    if (!patient || !amount || !method) {
      toast({ title: "Incomplete invoice", description: "Please enter all invoice details.", variant: "destructive" });
      return;
    }

    try {
      await createInvoice({ patient, amount, method, status: "Pending" });
      queryClient.invalidateQueries(["billing"]);
      toast({ title: "Invoice created", description: `Invoice for ${patient} has been added.` });
    } catch (error) {
      toast({ title: "Error", description: error instanceof Error ? error.message : "Failed to create invoice", variant: "destructive" });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div><h1 className="text-2xl font-bold text-foreground">Billing & Payments</h1><p className="text-sm text-muted-foreground">Manage invoices and payments</p></div>
        <button onClick={handleCreateInvoice} className="flex items-center gap-2 py-2 px-4 rounded-lg stat-gradient-blue text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"><Plus size={16} /> Create Invoice</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Revenue" value="₹124,850" change="15% growth" changeType="up" icon={IndianRupee} gradient="green" />
        <StatCard title="Pending Payments" value="₹12,450" icon={CreditCard} gradient="orange" />
        <StatCard title="Overdue" value="₹3,680" change="2 invoices" changeType="down" icon={TrendingUp} gradient="red" />
        <StatCard title="Invoices Sent" value="248" icon={FileText} gradient="blue" />
      </div>
      <div className="relative max-w-sm">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search invoices..."
          className="w-full pl-9 pr-4 py-2 rounded-lg bg-muted/50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-ring/20 text-foreground placeholder:text-muted-foreground" />
      </div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <ChartCard title="Invoices" subtitle={`${filtered.length} records`}>
          {isLoading ? (
            <div className="py-10 text-center text-sm text-muted-foreground">Loading invoices...</div>
          ) : (
            <DataTable columns={[
              { key: "id", label: "Invoice" },
              { key: "patient", label: "Patient", render: (r) => <span className="font-medium">{r.patient}</span> },
              { key: "amount", label: "Amount", render: (r) => <span className="font-semibold">{r.amount}</span> },
              { key: "date", label: "Date" },
              { key: "method", label: "Method" },
              { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} variant={statusV(r.status) as any} /> },
            ]} data={filtered} />
          )}
        </ChartCard>
      </motion.div>
    </div>
  );
};

export default BillingPage;
