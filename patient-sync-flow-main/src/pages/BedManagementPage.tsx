import { motion } from "framer-motion";
import { BedDouble } from "lucide-react";

const beds = [
  { id: "B-101", ward: "General", floor: "1st", status: "Occupied", patient: "Anika Sharma" },
  { id: "B-102", ward: "General", floor: "1st", status: "Available", patient: null },
  { id: "B-103", ward: "General", floor: "1st", status: "Cleaning", patient: null },
  { id: "B-201", ward: "ICU", floor: "2nd", status: "Occupied", patient: "Arjun Mehta" },
  { id: "B-202", ward: "ICU", floor: "2nd", status: "Occupied", patient: "Kavya Patel" },
  { id: "B-203", ward: "ICU", floor: "2nd", status: "Available", patient: null },
  { id: "B-301", ward: "Pediatrics", floor: "3rd", status: "Available", patient: null },
  { id: "B-302", ward: "Pediatrics", floor: "3rd", status: "Occupied", patient: "Priya Rao" },
  { id: "B-303", ward: "Pediatrics", floor: "3rd", status: "Reserved", patient: null },
  { id: "B-401", ward: "Maternity", floor: "4th", status: "Available", patient: null },
  { id: "B-402", ward: "Maternity", floor: "4th", status: "Occupied", patient: "Ananya Nair" },
  { id: "B-403", ward: "Maternity", floor: "4th", status: "Available", patient: null },
];

const statusColor = (s: string) => {
  if (s === "Occupied") return "bg-destructive/10 border-destructive/30 text-destructive";
  if (s === "Available") return "bg-success/10 border-success/30 text-success";
  if (s === "Cleaning") return "bg-warning/10 border-warning/30 text-warning";
  return "bg-info/10 border-info/30 text-info";
};

const BedManagementPage = () => {
  const wards = [...new Set(beds.map((b) => b.ward))];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Bed Management</h1>
        <p className="text-sm text-muted-foreground">Ward and bed occupancy overview</p>
      </div>

      {/* Legend */}
      <div className="flex gap-4 flex-wrap">
        {[["Available", "bg-success"], ["Occupied", "bg-destructive"], ["Cleaning", "bg-warning"], ["Reserved", "bg-info"]].map(([l, c]) => (
          <div key={l} className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className={`w-3 h-3 rounded-full ${c}`} /> {l}
          </div>
        ))}
      </div>

      {wards.map((ward) => (
        <motion.div key={ward} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-xl p-5">
          <h3 className="font-semibold text-foreground mb-4">{ward} Ward</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {beds.filter((b) => b.ward === ward).map((bed) => (
              <div key={bed.id} className={`p-3 rounded-lg border ${statusColor(bed.status)} text-center cursor-pointer hover:shadow-md transition-all`}>
                <BedDouble size={24} className="mx-auto mb-1" />
                <p className="text-xs font-semibold">{bed.id}</p>
                <p className="text-[10px] mt-1">{bed.patient || bed.status}</p>
              </div>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default BedManagementPage;
