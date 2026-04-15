import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Calendar, Clock, ArrowLeft, ArrowRight, Check, Star, MapPin, User } from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { format, addDays } from "date-fns";
import { Calendar as CalendarPicker } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { bookAppointment } from "@/lib/api";

const doctors = [
  { id: "D-001", name: "Dr. Aarti Sharma", specialization: "Cardiology", experience: "12 years", rating: 4.9, patients: 280, available: true, image: "AS", fee: 150, location: "Building A, Room 201" },
  { id: "D-002", name: "Dr. Vikram Mehta", specialization: "Neurology", experience: "8 years", rating: 4.7, patients: 210, available: true, image: "VM", fee: 120, location: "Building B, Room 105" },
  { id: "D-003", name: "Dr. Neha Kapoor", specialization: "Orthopedics", experience: "15 years", rating: 4.8, patients: 340, available: true, image: "NK", fee: 140, location: "Building A, Room 310" },
  { id: "D-004", name: "Dr. Rahul Gupta", specialization: "Pediatrics", experience: "10 years", rating: 4.6, patients: 190, available: false, image: "RG", fee: 100, location: "Building C, Room 102" },
  { id: "D-005", name: "Dr. Priya Patel", specialization: "Dermatology", experience: "6 years", rating: 4.5, patients: 150, available: true, image: "PP", fee: 110, location: "Building B, Room 208" },
  { id: "D-006", name: "Dr. Arjun Rao", specialization: "Cardiology", experience: "20 years", rating: 4.9, patients: 420, available: true, image: "AR", fee: 180, location: "Building A, Room 205" },
  { id: "D-007", name: "Dr. Ananya Iyer", specialization: "Ophthalmology", experience: "9 years", rating: 4.7, patients: 230, available: true, image: "AI", fee: 130, location: "Building C, Room 301" },
  { id: "D-008", name: "Dr. Rohan Joshi", specialization: "ENT", experience: "11 years", rating: 4.6, patients: 260, available: true, image: "RJ", fee: 125, location: "Building B, Room 310" },
];

const specializations = ["All", "Cardiology", "Neurology", "Orthopedics", "Pediatrics", "Dermatology", "Ophthalmology", "ENT"];

const timeSlots = [
  { time: "09:00 AM", available: true }, { time: "09:30 AM", available: true },
  { time: "10:00 AM", available: false }, { time: "10:30 AM", available: true },
  { time: "11:00 AM", available: true }, { time: "11:30 AM", available: false },
  { time: "12:00 PM", available: true }, { time: "02:00 PM", available: true },
  { time: "02:30 PM", available: true }, { time: "03:00 PM", available: false },
  { time: "03:30 PM", available: true }, { time: "04:00 PM", available: true },
  { time: "04:30 PM", available: true }, { time: "05:00 PM", available: false },
];

const BookAppointmentPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [search, setSearch] = useState("");
  const [specFilter, setSpecFilter] = useState("All");
  const [selectedDoctor, setSelectedDoctor] = useState<typeof doctors[0] | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(addDays(new Date(), 1));
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [reason, setReason] = useState("");
  const [booked, setBooked] = useState(false);

  const filtered = doctors.filter(
    (d) =>
      (specFilter === "All" || d.specialization === specFilter) &&
      (d.name.toLowerCase().includes(search.toLowerCase()) || d.specialization.toLowerCase().includes(search.toLowerCase()))
  );

  const steps = [
    { num: 1, label: "Select Doctor" },
    { num: 2, label: "Date & Time" },
    { num: 3, label: "Patient Details" },
    { num: 4, label: "Confirmation" },
  ];

  const canProceed = () => {
    if (step === 1) return !!selectedDoctor;
    if (step === 2) return !!selectedDate && !!selectedTime;
    if (step === 3) return patientName.trim().length > 0 && patientPhone.trim().length > 0;
    return true;
  };

  const handleBook = async () => {
    if (!selectedDoctor || !selectedDate || !selectedTime) {
      toast({ title: "Incomplete details", description: "Please complete the booking details before confirming.", variant: "destructive" });
      return;
    }

    try {
      await bookAppointment({
        patient: patientName,
        doctor: selectedDoctor.name,
        department: selectedDoctor.specialization,
        date: format(selectedDate, "PPP"),
        time: selectedTime,
        status: "Confirmed",
      });
      setBooked(true);
      toast({ title: "Appointment booked", description: "Your appointment has been scheduled successfully." });
    } catch (error) {
      toast({ title: "Booking failed", description: error instanceof Error ? error.message : "Unable to book appointment.", variant: "destructive" });
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Book Appointment</h1>
          <p className="text-sm text-muted-foreground">Schedule a visit with your preferred doctor</p>
        </div>
        <button onClick={() => navigate("/appointments")} className="text-sm text-primary hover:underline flex items-center gap-1">
          <ArrowLeft size={14} /> Back to Appointments
        </button>
      </div>

      {/* Stepper */}
      <div className="glass-card rounded-xl p-4">
        <div className="flex items-center justify-between">
          {steps.map((s, i) => (
            <div key={s.num} className="flex items-center flex-1">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all
                  ${step > s.num ? "stat-gradient-green text-primary-foreground" : step === s.num ? "stat-gradient-blue text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                  {step > s.num ? <Check size={14} /> : s.num}
                </div>
                <span className={`text-sm font-medium hidden sm:block ${step >= s.num ? "text-foreground" : "text-muted-foreground"}`}>
                  {s.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-3 ${step > s.num ? "bg-success" : "bg-border"}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Success state */}
      {booked && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card rounded-xl p-8 text-center">
          <div className="w-16 h-16 rounded-full stat-gradient-green flex items-center justify-center mx-auto mb-4">
            <Check size={32} className="text-primary-foreground" />
          </div>
          <h2 className="text-xl font-bold text-foreground mb-2">Appointment Booked!</h2>
          <p className="text-muted-foreground mb-6">Your appointment has been successfully scheduled.</p>
          <div className="glass-card rounded-lg p-4 max-w-sm mx-auto text-left space-y-2 mb-6">
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Doctor</span><span className="font-medium text-foreground">{selectedDoctor?.name}</span></div>
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Specialization</span><span className="font-medium text-foreground">{selectedDoctor?.specialization}</span></div>
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Date</span><span className="font-medium text-foreground">{selectedDate ? format(selectedDate, "PPP") : ""}</span></div>
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Time</span><span className="font-medium text-foreground">{selectedTime}</span></div>
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Patient</span><span className="font-medium text-foreground">{patientName}</span></div>
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Fee</span><span className="font-semibold text-success">₹{selectedDoctor?.fee}</span></div>
          </div>
          <div className="flex gap-3 justify-center">
            <button onClick={() => navigate("/appointments")} className="py-2 px-4 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors">
              View Appointments
            </button>
            <button onClick={() => { setBooked(false); setStep(1); setSelectedDoctor(null); setSelectedDate(addDays(new Date(), 1)); setSelectedTime(null); setPatientName(""); setPatientPhone(""); setReason(""); }}
              className="py-2 px-4 rounded-lg stat-gradient-blue text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
              Book Another
            </button>
          </div>
        </motion.div>
      )}

      {/* Step Content */}
      {!booked && (
        <AnimatePresence mode="wait">
          {/* Step 1: Doctor Selection */}
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              {/* Search & filters */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by doctor name or specialization..."
                    className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-muted/50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-ring/20 text-foreground placeholder:text-muted-foreground" />
                </div>
              </div>
              <div className="flex gap-2 flex-wrap">
                {specializations.map((s) => (
                  <button key={s} onClick={() => setSpecFilter(s)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${specFilter === s ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/30"}`}>
                    {s}
                  </button>
                ))}
              </div>

              {/* Doctor grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filtered.map((doc, i) => (
                  <motion.div key={doc.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
                    onClick={() => doc.available && setSelectedDoctor(doc)}
                    className={`glass-card rounded-xl p-5 cursor-pointer transition-all hover:shadow-xl
                      ${selectedDoctor?.id === doc.id ? "ring-2 ring-primary border-primary" : ""}
                      ${!doc.available ? "opacity-50 cursor-not-allowed" : ""}`}>
                    <div className="flex gap-4">
                      <div className="w-14 h-14 rounded-xl stat-gradient-blue flex items-center justify-center text-primary-foreground font-bold text-lg flex-shrink-0">
                        {doc.image}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-semibold text-foreground">{doc.name}</h3>
                            <p className="text-sm text-muted-foreground">{doc.specialization} • {doc.experience}</p>
                          </div>
                          <StatusBadge status={doc.available ? "Available" : "Unavailable"} variant={doc.available ? "success" : "default"} />
                        </div>
                        <div className="flex items-center gap-4 mt-3">
                          <span className="flex items-center gap-1 text-xs text-muted-foreground"><Star size={12} className="text-warning" fill="currentColor" /> {doc.rating}</span>
                          <span className="flex items-center gap-1 text-xs text-muted-foreground"><User size={12} /> {doc.patients} patients</span>
                          <span className="flex items-center gap-1 text-xs text-muted-foreground"><MapPin size={12} /> {doc.location.split(",")[0]}</span>
                        </div>
                        <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/50">
                          <span className="text-sm font-semibold text-foreground">${doc.fee} <span className="text-xs font-normal text-muted-foreground">/ visit</span></span>
                          {selectedDoctor?.id === doc.id && (
                            <span className="flex items-center gap-1 text-xs font-medium text-primary"><Check size={14} /> Selected</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              {filtered.length === 0 && (
                <div className="glass-card rounded-xl p-12 text-center">
                  <Search size={40} className="mx-auto text-muted-foreground mb-3" />
                  <h3 className="font-semibold text-foreground">No doctors found</h3>
                  <p className="text-sm text-muted-foreground mt-1">Try a different specialization or search term</p>
                </div>
              )}
            </motion.div>
          )}

          {/* Step 2: Date & Time */}
          {step === 2 && selectedDoctor && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              {/* Selected doctor summary */}
              <div className="glass-card rounded-xl p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl stat-gradient-blue flex items-center justify-center text-primary-foreground font-bold flex-shrink-0">
                  {selectedDoctor.image}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{selectedDoctor.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedDoctor.specialization} • {selectedDoctor.location}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Date picker */}
                <div className="glass-card rounded-xl p-5">
                  <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2"><Calendar size={18} className="text-primary" /> Select Date</h3>
                  <Popover>
                    <PopoverTrigger asChild>
                      <button className={cn(
                        "w-full justify-start text-left font-normal flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border bg-muted/50 text-sm",
                        !selectedDate && "text-muted-foreground"
                      )}>
                        <Calendar size={16} className="text-muted-foreground" />
                        {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <CalendarPicker
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        disabled={(date) => date < new Date() || date > addDays(new Date(), 30)}
                        initialFocus
                        className={cn("p-3 pointer-events-auto")}
                      />
                    </PopoverContent>
                  </Popover>

                  {/* Quick date options */}
                  <div className="flex gap-2 mt-3 flex-wrap">
                    {[1, 2, 3, 5, 7].map((d) => {
                      const date = addDays(new Date(), d);
                      const isSelected = selectedDate?.toDateString() === date.toDateString();
                      return (
                        <button key={d} onClick={() => setSelectedDate(date)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all
                            ${isSelected ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/30"}`}>
                          {d === 1 ? "Tomorrow" : format(date, "EEE, MMM d")}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time slots */}
                <div className="glass-card rounded-xl p-5">
                  <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2"><Clock size={18} className="text-primary" /> Select Time</h3>
                  <div className="mb-3">
                    <p className="text-xs text-muted-foreground mb-2">Morning</p>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {timeSlots.filter((_, i) => i < 7).map((slot) => (
                        <button key={slot.time} disabled={!slot.available}
                          onClick={() => setSelectedTime(slot.time)}
                          className={`py-2 px-2 rounded-lg text-xs font-medium border transition-all
                            ${!slot.available ? "bg-muted/30 text-muted-foreground/50 border-border/50 cursor-not-allowed line-through" :
                              selectedTime === slot.time ? "border-primary bg-primary text-primary-foreground" :
                              "border-border text-foreground hover:border-primary/50"}`}>
                          {slot.time}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-2">Afternoon</p>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {timeSlots.filter((_, i) => i >= 7).map((slot) => (
                        <button key={slot.time} disabled={!slot.available}
                          onClick={() => setSelectedTime(slot.time)}
                          className={`py-2 px-2 rounded-lg text-xs font-medium border transition-all
                            ${!slot.available ? "bg-muted/30 text-muted-foreground/50 border-border/50 cursor-not-allowed line-through" :
                              selectedTime === slot.time ? "border-primary bg-primary text-primary-foreground" :
                              "border-border text-foreground hover:border-primary/50"}`}>
                          {slot.time}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 3: Patient Details */}
          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <div className="glass-card rounded-xl p-6 max-w-lg mx-auto space-y-4">
                <h3 className="font-semibold text-foreground text-lg">Patient Information</h3>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Full Name *</label>
                  <input value={patientName} onChange={(e) => setPatientName(e.target.value)} placeholder="Enter patient name"
                    className="w-full px-4 py-2.5 rounded-lg bg-muted/50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-ring/20 text-foreground placeholder:text-muted-foreground" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Phone Number *</label>
                  <input value={patientPhone} onChange={(e) => setPatientPhone(e.target.value)} placeholder="+1 234-567-8900"
                    className="w-full px-4 py-2.5 rounded-lg bg-muted/50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-ring/20 text-foreground placeholder:text-muted-foreground" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Reason for Visit</label>
                  <textarea value={reason} onChange={(e) => setReason(e.target.value)} rows={3} placeholder="Describe your symptoms or reason for visit..."
                    className="w-full px-4 py-2.5 rounded-lg bg-muted/50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-ring/20 text-foreground placeholder:text-muted-foreground resize-none" />
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 4: Review */}
          {step === 4 && selectedDoctor && (
            <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <div className="glass-card rounded-xl p-6 max-w-lg mx-auto space-y-5">
                <h3 className="font-semibold text-foreground text-lg">Review Appointment</h3>

                <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/30 border border-border/50">
                  <div className="w-12 h-12 rounded-xl stat-gradient-blue flex items-center justify-center text-primary-foreground font-bold flex-shrink-0">
                    {selectedDoctor.image}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{selectedDoctor.name}</h4>
                    <p className="text-sm text-muted-foreground">{selectedDoctor.specialization}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    ["Date", selectedDate ? format(selectedDate, "EEEE, MMMM d, yyyy") : ""],
                    ["Time", selectedTime || ""],
                    ["Location", selectedDoctor.location],
                    ["Patient", patientName],
                    ["Phone", patientPhone],
                    ["Reason", reason || "Not specified"],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between text-sm border-b border-border/50 pb-2 last:border-0">
                      <span className="text-muted-foreground">{label}</span>
                      <span className="font-medium text-foreground text-right max-w-[60%]">{value}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg stat-gradient-blue/10 border border-primary/20">
                  <span className="text-sm font-medium text-foreground">Consultation Fee</span>
                  <span className="text-xl font-bold text-primary">₹{selectedDoctor.fee}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {/* Navigation buttons */}
      {!booked && (
        <div className="flex items-center justify-between">
          <button onClick={() => setStep(Math.max(1, step - 1))} disabled={step === 1}
            className={`flex items-center gap-2 py-2 px-4 rounded-lg border border-border text-sm font-medium transition-colors
              ${step === 1 ? "opacity-50 cursor-not-allowed text-muted-foreground" : "text-foreground hover:bg-muted"}`}>
            <ArrowLeft size={16} /> Previous
          </button>
          {step < 4 ? (
            <button onClick={() => setStep(step + 1)} disabled={!canProceed()}
              className={`flex items-center gap-2 py-2 px-4 rounded-lg text-sm font-medium transition-all
                ${canProceed() ? "stat-gradient-blue text-primary-foreground hover:opacity-90" : "bg-muted text-muted-foreground cursor-not-allowed"}`}>
              Next <ArrowRight size={16} />
            </button>
          ) : (
            <button onClick={handleBook} className="flex items-center gap-2 py-2 px-4 rounded-lg stat-gradient-green text-secondary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
              <Check size={16} /> Confirm Booking
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default BookAppointmentPage;
