import { useAuth } from "@/contexts/AuthContext";
import { StatCard } from "@/components/StatCard";
import { ChartCard } from "@/components/ChartCard";
import { StatusBadge } from "@/components/StatusBadge";
import { DataTable } from "@/components/DataTable";
import { Users, Stethoscope, Calendar, IndianRupee, BedDouble, Pill, TrendingUp, Clock } from "lucide-react";
import { motion } from "framer-motion";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar, Legend
} from "recharts";

const revenueData = [
  { month: "Jan", revenue: 42000 }, { month: "Feb", revenue: 48000 }, { month: "Mar", revenue: 55000 },
  { month: "Apr", revenue: 51000 }, { month: "May", revenue: 60000 }, { month: "Jun", revenue: 67000 },
  { month: "Jul", revenue: 72000 },
];

const departmentData = [
  { name: "Cardiology", value: 30 }, { name: "Neurology", value: 22 },
  { name: "Orthopedics", value: 18 }, { name: "Pediatrics", value: 15 }, { name: "Other", value: 15 },
];

const appointmentData = [
  { day: "Mon", completed: 45, cancelled: 5 }, { day: "Tue", completed: 52, cancelled: 3 },
  { day: "Wed", completed: 38, cancelled: 7 }, { day: "Thu", completed: 60, cancelled: 4 },
  { day: "Fri", completed: 55, cancelled: 6 }, { day: "Sat", completed: 30, cancelled: 2 },
];

const COLORS = ["hsl(210, 90%, 45%)", "hsl(160, 60%, 42%)", "hsl(38, 92%, 50%)", "hsl(270, 70%, 55%)", "hsl(0, 72%, 51%)"];

const recentPatients = [
  { name: "Anika Sharma", age: 34, department: "Cardiology", status: "Admitted", date: "Apr 14, 2026" },
  { name: "Rohan Singh", age: 52, department: "Neurology", status: "Discharged", date: "Apr 13, 2026" },
  { name: "Priya Rao", age: 28, department: "Orthopedics", status: "Under Observation", date: "Apr 14, 2026" },
  { name: "Arjun Mehta", age: 45, department: "Cardiology", status: "Admitted", date: "Apr 12, 2026" },
  { name: "Kavya Patel", age: 61, department: "Pediatrics", status: "Discharged", date: "Apr 11, 2026" },
];

const statusVariant = (s: string) => {
  if (s === "Admitted") return "info";
  if (s === "Discharged") return "success";
  return "warning";
};

const DashboardPage = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-foreground">
          Good morning, {user?.name || "User"} 👋
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Here's what's happening at your hospital today.
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Patients" value="2,847" change="12% from last month" changeType="up" icon={Users} gradient="blue" />
        <StatCard title="Active Doctors" value="184" change="3 new this week" changeType="up" icon={Stethoscope} gradient="green" />
        <StatCard title="Appointments Today" value="64" change="8% from yesterday" changeType="up" icon={Calendar} gradient="orange" />
        <StatCard title="Revenue (MTD)" value="₹67,240" change="15% growth" changeType="up" icon={IndianRupee} gradient="purple" />
      </div>

      {/* Secondary stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Bed Occupancy" value="78%" change="5% increase" changeType="up" icon={BedDouble} gradient="blue" />
        <StatCard title="Medicine Alerts" value="12" change="Low stock items" changeType="down" icon={Pill} gradient="red" />
        <StatCard title="Avg Wait Time" value="14 min" change="2 min faster" changeType="up" icon={Clock} gradient="green" />
        <StatCard title="Patient Satisfaction" value="4.8/5" change="0.2 improvement" changeType="up" icon={TrendingUp} gradient="orange" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <ChartCard title="Revenue Overview" subtitle="Monthly revenue for 2026">
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(210, 90%, 45%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(210, 90%, 45%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(215, 15%, 50%)" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(215, 15%, 50%)" />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stroke="hsl(210, 90%, 45%)" fill="url(#revenueGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
        <ChartCard title="By Department" subtitle="Patient distribution">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={departmentData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value" paddingAngle={4}>
                {departmentData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend iconSize={10} wrapperStyle={{ fontSize: "12px" }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Bar chart + Recent table */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Weekly Appointments" subtitle="Completed vs Cancelled">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={appointmentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="hsl(215, 15%, 50%)" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(215, 15%, 50%)" />
              <Tooltip />
              <Bar dataKey="completed" fill="hsl(210, 90%, 45%)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="cancelled" fill="hsl(0, 72%, 51%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Recent Patients" subtitle="Latest registrations">
          <DataTable
            columns={[
              { key: "name", label: "Patient" },
              { key: "department", label: "Dept" },
              { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} variant={statusVariant(r.status) as any} /> },
              { key: "date", label: "Date" },
            ]}
            data={recentPatients}
          />
        </ChartCard>
      </div>
    </div>
  );
};

export default DashboardPage;
