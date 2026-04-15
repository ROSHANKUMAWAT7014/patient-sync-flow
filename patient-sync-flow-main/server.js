import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, required: true, enum: ["patient", "doctor", "receptionist", "pharmacist"] },
  phone: { type: String },
  createdAt: { type: Date, default: Date.now },
});

const User = mongoose.model("User", userSchema);

const patients = [
  { id: "P-001", name: "Anika Sharma", age: 34, gender: "Female", phone: "+91 98765 43210", blood: "A+", status: "Admitted", lastVisit: "Apr 14, 2026" },
  { id: "P-002", name: "Rohan Singh", age: 52, gender: "Male", phone: "+91 91234 56789", blood: "O-", status: "Outpatient", lastVisit: "Apr 13, 2026" },
  { id: "P-003", name: "Priya Rao", age: 28, gender: "Female", phone: "+91 99876 54321", blood: "B+", status: "Under Observation", lastVisit: "Apr 14, 2026" },
  { id: "P-004", name: "Arjun Mehta", age: 45, gender: "Male", phone: "+91 90765 43210", blood: "AB+", status: "Discharged", lastVisit: "Apr 12, 2026" },
  { id: "P-005", name: "Kavya Patel", age: 61, gender: "Female", phone: "+91 92345 67890", blood: "O+", status: "Admitted", lastVisit: "Apr 11, 2026" },
  { id: "P-006", name: "Aarav Kumar", age: 38, gender: "Male", phone: "+91 93456 78901", blood: "A-", status: "Outpatient", lastVisit: "Apr 10, 2026" },
];

const doctors = [
  { id: "D-001", name: "Dr. Aarti Sharma", specialization: "Cardiology", experience: "12 years", rating: 4.9, patients: 280, status: "Available", available: true, fee: 150, location: "Building A, Room 201", image: "AS" },
  { id: "D-002", name: "Dr. Vikram Mehta", specialization: "Neurology", experience: "8 years", rating: 4.7, patients: 210, status: "Available", available: true, fee: 120, location: "Building B, Room 105", image: "VM" },
  { id: "D-003", name: "Dr. Neha Kapoor", specialization: "Orthopedics", experience: "15 years", rating: 4.8, patients: 340, status: "Available", available: true, fee: 140, location: "Building A, Room 310", image: "NK" },
  { id: "D-004", name: "Dr. Rahul Gupta", specialization: "Pediatrics", experience: "10 years", rating: 4.6, patients: 190, status: "On Leave", available: false, fee: 100, location: "Building C, Room 102", image: "RG" },
  { id: "D-005", name: "Dr. Priya Patel", specialization: "Dermatology", experience: "6 years", rating: 4.5, patients: 150, status: "Available", available: true, fee: 110, location: "Building B, Room 208", image: "PP" },
];

const appointments = [
  { id: "APT-001", patient: "Anika Sharma", doctor: "Dr. Aarti Sharma", department: "Cardiology", date: "Apr 14, 2026", time: "09:00 AM", status: "Confirmed" },
  { id: "APT-002", patient: "Rohan Singh", doctor: "Dr. Vikram Mehta", department: "Neurology", date: "Apr 14, 2026", time: "10:30 AM", status: "Pending" },
  { id: "APT-003", patient: "Priya Rao", doctor: "Dr. Neha Kapoor", department: "Orthopedics", date: "Apr 14, 2026", time: "11:00 AM", status: "Completed" },
  { id: "APT-004", patient: "Arjun Mehta", doctor: "Dr. Aarti Sharma", department: "Cardiology", date: "Apr 14, 2026", time: "02:00 PM", status: "Cancelled" },
  { id: "APT-005", patient: "Kavya Patel", doctor: "Dr. Rahul Gupta", department: "Pediatrics", date: "Apr 14, 2026", time: "03:30 PM", status: "Confirmed" },
  { id: "APT-006", patient: "Aarav Kumar", doctor: "Dr. Vikram Mehta", department: "Neurology", date: "Apr 15, 2026", time: "09:30 AM", status: "Pending" },
];

const billing = [
  { id: "INV-001", patient: "Anika Sharma", amount: "₹1,250", date: "Apr 14, 2026", method: "Insurance", status: "Paid" },
  { id: "INV-002", patient: "Rohan Singh", amount: "₹450", date: "Apr 13, 2026", method: "Credit Card", status: "Pending" },
  { id: "INV-003", patient: "Priya Rao", amount: "₹2,100", date: "Apr 14, 2026", method: "Cash", status: "Paid" },
  { id: "INV-004", patient: "Arjun Mehta", amount: "₹680", date: "Apr 12, 2026", method: "Insurance", status: "Overdue" },
  { id: "INV-005", patient: "Kavya Patel", amount: "₹950", date: "Apr 11, 2026", method: "Credit Card", status: "Paid" },
];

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

const emergencies = [
  { id: "EM-001", patient: "Sameer Varma", age: 45, type: "Cardiac Arrest", priority: "Critical", time: "2 min ago", status: "In Treatment" },
  { id: "EM-002", patient: "Meera Iyer", age: 32, type: "Accident Trauma", priority: "High", time: "8 min ago", status: "Waiting" },
  { id: "EM-003", patient: "Aditya Joshi", age: 67, type: "Stroke", priority: "Critical", time: "12 min ago", status: "In Treatment" },
  { id: "EM-004", patient: "Nisha Desai", age: 28, type: "Fracture", priority: "Medium", time: "20 min ago", status: "Waiting" },
];

const notifications = [
  { id: 1, title: "Appointment Confirmed", desc: "Your appointment with Dr. Aarti Sharma on Apr 15 at 10:00 AM has been confirmed.", icon: "calendar", type: "info", time: "5 min ago", read: false },
  { id: 2, title: "Payment Received", desc: "Payment of ₹1,250 received from Anika Sharma (INV-001).", icon: "credit-card", type: "success", time: "1 hour ago", read: true },
  { id: 3, title: "Medicine Refill", desc: "Metformin 500mg needs urgent reorder. Current stock: 12 units.", icon: "pill", type: "destructive", time: "3 hours ago", read: false },
  { id: 4, title: "New Patient Registration", desc: "Aarav Kumar has registered as a new outpatient.", icon: "check-circle", type: "info", time: "4 hours ago", read: true },
];

const medicines = [
  { id: "MED-001", name: "Paracetamol 500mg", category: "Analgesic", stock: 45, supplier: "MedSupply Co.", expiry: "Dec 2026", status: "Low Stock" },
  { id: "MED-002", name: "Amoxicillin 250mg", category: "Antibiotic", stock: 320, supplier: "PharmaCorp", expiry: "Mar 2027", status: "In Stock" },
  { id: "MED-003", name: "Omeprazole 20mg", category: "Antacid", stock: 180, supplier: "HealthFirst", expiry: "Jun 2027", status: "In Stock" },
  { id: "MED-004", name: "Metformin 500mg", category: "Antidiabetic", stock: 12, supplier: "MedSupply Co.", expiry: "Jan 2027", status: "Critical" },
  { id: "MED-005", name: "Lisinopril 10mg", category: "Antihypertensive", stock: 95, supplier: "PharmaCorp", expiry: "Sep 2026", status: "In Stock" },
  { id: "MED-006", name: "Atorvastatin 20mg", category: "Statin", stock: 0, supplier: "HealthFirst", expiry: "N/A", status: "Out of Stock" },
];

app.get("/", (req, res) => {
  res.send("API Running");
});

app.post("/api/auth/register", async (req, res) => {
  try {
    const { firstName, lastName, email, password, role } = req.body;
    if (!firstName || !lastName || !email || !password || !role) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists with this email" });
    }

    const user = new User({ firstName, lastName, email, password, role });
    await user.save();

    return res.status(201).json({ message: "User registered successfully", user: { name: `${firstName} ${lastName}`, email, role, avatar: undefined } });
  } catch (error) {
    console.error("Registration error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password, role } = req.body;
    if (!email || !password || !role) {
      return res.status(400).json({ error: "Email, password, and role are required" });
    }

    const user = await User.findOne({ email, role });
    if (!user || user.password !== password) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    return res.json({ user: { name: `${user.firstName} ${user.lastName}`, email: user.email, role: user.role, avatar: undefined }, token: "jwt-token-here" });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/api/auth/forgot-password", (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: "Email is required" });
  return res.json({ message: "Password reset link sent to your email" });
});

app.put("/api/auth/profile", async (req, res) => {
  const { email, name, phone } = req.body;
  if (!email || !name) return res.status(400).json({ error: "Email and name are required" });

  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ error: "User not found" });

  const [firstName, ...rest] = name.split(" ");
  user.firstName = firstName;
  user.lastName = rest.join(" ") || user.lastName;
  user.phone = phone || user.phone;
  await user.save();

  return res.json({ message: "Profile updated", user: { name: `${user.firstName} ${user.lastName}`, email: user.email, role: user.role, avatar: undefined, phone: user.phone } });
});

app.put("/api/auth/update-password", async (req, res) => {
  const { email, currentPassword, newPassword } = req.body;
  if (!email || !currentPassword || !newPassword) return res.status(400).json({ error: "Email, current password and new password are required" });

  const user = await User.findOne({ email });
  if (!user || user.password !== currentPassword) return res.status(401).json({ error: "Invalid current password" });

  user.password = newPassword;
  await user.save();
  return res.json({ message: "Password updated successfully" });
});

app.get("/api/patients", (req, res) => res.json(patients));
app.post("/api/patients", (req, res) => {
  const { name, age, gender, phone, blood, status } = req.body;
  if (!name || !age || !gender || !phone || !blood || !status) {
    return res.status(400).json({ error: "All patient fields are required" });
  }
  const id = `P-${String(patients.length + 1).padStart(3, "0")}`;
  const patient = { id, name, age, gender, phone, blood, status, lastVisit: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) };
  patients.unshift(patient);
  return res.status(201).json(patient);
});

app.get("/api/appointments", (req, res) => res.json(appointments));
app.post("/api/appointments/book", (req, res) => {
  const { patient, doctor, department, date, time, status } = req.body;
  if (!patient || !doctor || !department || !date || !time) {
    return res.status(400).json({ error: "All appointment details are required" });
  }
  const id = `APT-${String(appointments.length + 1).padStart(3, "0")}`;
  const appointment = { id, patient, doctor, department, date, time, status: status || "Confirmed" };
  appointments.unshift(appointment);
  return res.status(201).json(appointment);
});

app.get("/api/doctors", (req, res) => res.json(doctors));

app.get("/api/billing", (req, res) => res.json(billing));
app.post("/api/billing", (req, res) => {
  const { patient, amount, method, status } = req.body;
  if (!patient || !amount || !method) {
    return res.status(400).json({ error: "Patient, amount, and payment method are required" });
  }
  const id = `INV-${String(billing.length + 1).padStart(3, "0")}`;
  const invoice = { id, patient, amount, date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }), method, status: status || "Pending" };
  billing.unshift(invoice);
  return res.status(201).json(invoice);
});

app.get("/api/beds", (req, res) => res.json(beds));
app.get("/api/emergencies", (req, res) => res.json(emergencies));
app.post("/api/emergencies", (req, res) => {
  const { patient, age, type, priority, status } = req.body;
  if (!patient || !age || !type || !priority) {
    return res.status(400).json({ error: "Patient, age, type, and priority are required" });
  }
  const id = `EM-${String(emergencies.length + 1).padStart(3, "0")}`;
  const entry = { id, patient, age, type, priority, time: "Just now", status: status || "Waiting" };
  emergencies.unshift(entry);
  return res.status(201).json(entry);
});

app.get("/api/notifications", (req, res) => res.json(notifications));
app.post("/api/notifications/read-all", (req, res) => {
  notifications.forEach((item) => { item.read = true; });
  return res.json({ message: "All notifications marked as read" });
});

app.get("/api/medicines", (req, res) => res.json(medicines));
app.post("/api/medicines", (req, res) => {
  const { name, category, stock, supplier, expiry, status } = req.body;
  if (!name || !category || stock == null || !supplier || !expiry || !status) {
    return res.status(400).json({ error: "All medicine fields are required" });
  }
  const id = `MED-${String(medicines.length + 1).padStart(3, "0")}`;
  const medicine = { id, name, category, stock, supplier, expiry, status };
  medicines.unshift(medicine);
  return res.status(201).json(medicine);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});