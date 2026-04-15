import http from "http";
import dotenv from "dotenv";

dotenv.config();

const data = {
  patients: [
    { id: "P-001", name: "Anika Sharma", age: 34, gender: "Female", phone: "+91 98765 43210", blood: "A+", status: "Admitted", lastVisit: "Apr 14, 2026" },
    { id: "P-002", name: "Rohan Singh", age: 52, gender: "Male", phone: "+91 91234 56789", blood: "O-", status: "Outpatient", lastVisit: "Apr 13, 2026" },
    { id: "P-003", name: "Priya Rao", age: 28, gender: "Female", phone: "+91 99876 54321", blood: "B+", status: "Under Observation", lastVisit: "Apr 14, 2026" },
    { id: "P-004", name: "Arjun Mehta", age: 45, gender: "Male", phone: "+91 90765 43210", blood: "AB+", status: "Discharged", lastVisit: "Apr 12, 2026" },
    { id: "P-005", name: "Kavya Patel", age: 61, gender: "Female", phone: "+91 92345 67890", blood: "O+", status: "Admitted", lastVisit: "Apr 11, 2026" },
    { id: "P-006", name: "Aarav Kumar", age: 38, gender: "Male", phone: "+91 93456 78901", blood: "A-", status: "Outpatient", lastVisit: "Apr 10, 2026" },
  ],
  appointments: [
    { id: "APT-001", patient: "Anika Sharma", doctor: "Dr. Aarti Sharma", department: "Cardiology", date: "Apr 14, 2026", time: "09:00 AM", status: "Confirmed" },
    { id: "APT-002", patient: "Rohan Singh", doctor: "Dr. Vikram Mehta", department: "Neurology", date: "Apr 14, 2026", time: "10:30 AM", status: "Pending" },
    { id: "APT-003", patient: "Priya Rao", doctor: "Dr. Neha Kapoor", department: "Orthopedics", date: "Apr 14, 2026", time: "11:00 AM", status: "Completed" },
    { id: "APT-004", patient: "Arjun Mehta", doctor: "Dr. Aarti Sharma", department: "Cardiology", date: "Apr 14, 2026", time: "02:00 PM", status: "Cancelled" },
    { id: "APT-005", patient: "Kavya Patel", doctor: "Dr. Rahul Gupta", department: "Pediatrics", date: "Apr 14, 2026", time: "03:30 PM", status: "Confirmed" },
    { id: "APT-006", patient: "Aarav Kumar", doctor: "Dr. Vikram Mehta", department: "Neurology", date: "Apr 15, 2026", time: "09:30 AM", status: "Pending" },
    { id: "APT-007", patient: "Ananya Nair", doctor: "Dr. Neha Kapoor", department: "Orthopedics", date: "Apr 15, 2026", time: "10:00 AM", status: "Confirmed" },
  ],
  doctors: [
    { id: "D-001", name: "Dr. Aarti Sharma", specialization: "Cardiology", experience: "12 years", rating: 4.9, patients: 420, status: "Available" },
    { id: "D-002", name: "Dr. Vikram Mehta", specialization: "Neurology", experience: "8 years", rating: 4.7, patients: 210, status: "In Surgery" },
    { id: "D-003", name: "Dr. Neha Kapoor", specialization: "Orthopedics", experience: "15 years", rating: 4.8, patients: 340, status: "Available" },
    { id: "D-004", name: "Dr. Rahul Gupta", specialization: "Pediatrics", experience: "10 years", rating: 4.6, patients: 190, status: "On Leave" },
    { id: "D-005", name: "Dr. Priya Patel", specialization: "Dermatology", experience: "6 years", rating: 4.5, patients: 150, status: "Available" },
  ],
  billing: [
    { id: "INV-001", patient: "Anika Sharma", amount: "₹1,250", date: "Apr 14, 2026", method: "Insurance", status: "Paid" },
    { id: "INV-002", patient: "Rohan Singh", amount: "₹450", date: "Apr 13, 2026", method: "Credit Card", status: "Pending" },
    { id: "INV-003", patient: "Priya Rao", amount: "₹2,100", date: "Apr 14, 2026", method: "Cash", status: "Paid" },
    { id: "INV-004", patient: "Arjun Mehta", amount: "₹680", date: "Apr 12, 2026", method: "Insurance", status: "Overdue" },
    { id: "INV-005", patient: "Kavya Patel", amount: "₹950", date: "Apr 11, 2026", method: "Credit Card", status: "Paid" },
  ],
  beds: [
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
  ],
  emergencies: [
    { id: "EM-001", patient: "Sameer Varma", age: 45, type: "Cardiac Arrest", priority: "Critical", time: "2 min ago", status: "In Treatment" },
    { id: "EM-002", patient: "Meera Iyer", age: 32, type: "Accident Trauma", priority: "High", time: "8 min ago", status: "Waiting" },
    { id: "EM-003", patient: "Aditya Joshi", age: 67, type: "Stroke", priority: "Critical", time: "12 min ago", status: "In Treatment" },
    { id: "EM-004", patient: "Nisha Desai", age: 28, type: "Fracture", priority: "Medium", time: "20 min ago", status: "Waiting" },
  ],
  notifications: [
    { id: 1, title: "Appointment Confirmed", desc: "Your appointment with Dr. Aarti Sharma on Apr 15 at 10:00 AM has been confirmed.", icon: "calendar", type: "info", time: "5 min ago", read: false },
    { id: 3, title: "Payment Received", desc: "Payment of ₹1,250 received from Anika Sharma (INV-001).", icon: "credit-card", type: "success", time: "1 hour ago", read: true },
    { id: 5, title: "Medicine Refill", desc: "Metformin 500mg needs urgent reorder. Current stock: 12 units.", icon: "pill", type: "destructive", time: "3 hours ago", read: false },
    { id: 6, title: "New Patient Registration", desc: "Aarav Kumar has registered as a new outpatient.", icon: "check-circle", type: "info", time: "4 hours ago", read: true },
  ],
};

const users = [];

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json",
};

const sendJson = (res, status, payload) => {
  res.writeHead(status, corsHeaders);
  res.end(JSON.stringify(payload));
};

const parseBody = (req) => new Promise((resolve, reject) => {
  let body = "";
  req.on("data", (chunk) => { body += chunk; });
  req.on("end", () => resolve(body));
  req.on("error", reject);
});

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "", `http://${req.headers.host}`);
  const { pathname } = url;

  if (req.method === "OPTIONS") {
    res.writeHead(204, corsHeaders);
    return res.end();
  }

  if (req.method === "GET") {
    switch (pathname) {
      case "/api/patients":
        return sendJson(res, 200, data.patients);
      case "/api/appointments":
        return sendJson(res, 200, data.appointments);
      case "/api/doctors":
        return sendJson(res, 200, data.doctors);
      case "/api/billing":
        return sendJson(res, 200, data.billing);
      case "/api/beds":
        return sendJson(res, 200, data.beds);
      case "/api/emergencies":
        return sendJson(res, 200, data.emergencies);
      case "/api/notifications":
        return sendJson(res, 200, data.notifications);
      default:
        return sendJson(res, 404, { error: "Not found" });
    }
  }

  if (req.method === "POST" && pathname === "/api/auth/login") {
    try {
      const body = await parseBody(req);
      const payload = JSON.parse(body);
      const { email, password, role } = payload;
      if (!email || !password || !role) {
        return sendJson(res, 400, { error: "Email, password, and role are required" });
      }

      const existingUser = users.find((u) => u.email === email && u.role === role);
      if (!existingUser || existingUser.password !== password) {
        return sendJson(res, 401, { error: "Invalid credentials" });
      }

      const user = {
        name: `${existingUser.firstName} ${existingUser.lastName}`,
        email: existingUser.email,
        role: existingUser.role,
        avatar: existingUser.avatar,
      };

      return sendJson(res, 200, { user, token: "mock-token" });
    } catch (error) {
      return sendJson(res, 400, { error: "Invalid JSON payload" });
    }
  }

  if (req.method === "POST" && pathname === "/api/auth/register") {
    try {
      const body = await parseBody(req);
      const payload = JSON.parse(body);
      const { firstName, lastName, email, password, role } = payload;
      if (!firstName || !lastName || !email || !password || !role) {
        return sendJson(res, 400, { error: "All fields are required" });
      }

      if (users.some((u) => u.email === email)) {
        return sendJson(res, 400, { error: "User already exists with this email" });
      }

      const newUser = { firstName, lastName, email, password, role, avatar: undefined };
      users.push(newUser);

      return sendJson(res, 201, { message: "User registered successfully", user: { name: `${firstName} ${lastName}`, email, role, avatar: undefined } });
    } catch (error) {
      return sendJson(res, 400, { error: "Invalid JSON payload" });
    }
  }

  sendJson(res, 404, { error: "Not found" });
});

const PORT = process.env.PORT ? Number(process.env.PORT) : Number(process.env.BACKEND_PORT ?? 5001);
server.listen(PORT, () => {
  console.log(`Backend API server running on http://localhost:${PORT}`);
});
