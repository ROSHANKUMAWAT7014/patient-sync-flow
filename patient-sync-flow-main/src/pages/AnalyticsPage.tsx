import { ChartCard } from "@/components/ChartCard";
import { StatCard } from "@/components/StatCard";
import { BarChart3, TrendingUp, Users, IndianRupee } from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, Legend
} from "recharts";

const revenueData = [
  { month: "Jan", revenue: 42000, expenses: 28000 }, { month: "Feb", revenue: 48000, expenses: 30000 },
  { month: "Mar", revenue: 55000, expenses: 32000 }, { month: "Apr", revenue: 51000, expenses: 29000 },
  { month: "May", revenue: 60000, expenses: 35000 }, { month: "Jun", revenue: 67000, expenses: 38000 },
];

const deptData = [
  { dept: "Cardiology", patients: 420 }, { dept: "Neurology", patients: 310 },
  { dept: "Orthopedics", patients: 280 }, { dept: "Pediatrics", patients: 260 },
  { dept: "ENT", patients: 190 },
];

const ratingData = [
  { name: "5 Star", value: 45 }, { name: "4 Star", value: 30 },
  { name: "3 Star", value: 15 }, { name: "2 Star", value: 7 }, { name: "1 Star", value: 3 },
];

const COLORS = ["hsl(210, 90%, 45%)", "hsl(160, 60%, 42%)", "hsl(38, 92%, 50%)", "hsl(270, 70%, 55%)", "hsl(0, 72%, 51%)"];

const AnalyticsPage = () => (
  <div className="space-y-6">
    <div><h1 className="text-2xl font-bold text-foreground">Analytics</h1><p className="text-sm text-muted-foreground">Hospital performance metrics</p></div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard title="Monthly Revenue" value="₹67,240" change="15% growth" changeType="up" icon={IndianRupee} gradient="green" />
      <StatCard title="Total Appointments" value="1,847" change="12% increase" changeType="up" icon={BarChart3} gradient="blue" />
      <StatCard title="New Patients" value="342" change="8% growth" changeType="up" icon={Users} gradient="orange" />
      <StatCard title="Avg Rating" value="4.6/5" change="0.3 improvement" changeType="up" icon={TrendingUp} gradient="purple" />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <ChartCard title="Revenue vs Expenses" subtitle="Monthly comparison">
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={revenueData}>
            <defs>
              <linearGradient id="revG" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="hsl(160, 60%, 42%)" stopOpacity={0.3} /><stop offset="95%" stopColor="hsl(160, 60%, 42%)" stopOpacity={0} /></linearGradient>
              <linearGradient id="expG" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="hsl(0, 72%, 51%)" stopOpacity={0.3} /><stop offset="95%" stopColor="hsl(0, 72%, 51%)" stopOpacity={0} /></linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(215, 15%, 50%)" />
            <YAxis tick={{ fontSize: 12 }} stroke="hsl(215, 15%, 50%)" />
            <Tooltip />
            <Area type="monotone" dataKey="revenue" stroke="hsl(160, 60%, 42%)" fill="url(#revG)" strokeWidth={2} />
            <Area type="monotone" dataKey="expenses" stroke="hsl(0, 72%, 51%)" fill="url(#expG)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Department Performance" subtitle="Patient volume by department">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={deptData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
            <XAxis dataKey="dept" tick={{ fontSize: 11 }} stroke="hsl(215, 15%, 50%)" />
            <YAxis tick={{ fontSize: 12 }} stroke="hsl(215, 15%, 50%)" />
            <Tooltip />
            <Bar dataKey="patients" fill="hsl(210, 90%, 45%)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>

    <ChartCard title="Doctor Ratings Distribution" subtitle="Overall satisfaction">
      <div className="max-w-md mx-auto">
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie data={ratingData} cx="50%" cy="50%" outerRadius={100} dataKey="value" paddingAngle={3} label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}>
              {ratingData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  </div>
);

export default AnalyticsPage;
