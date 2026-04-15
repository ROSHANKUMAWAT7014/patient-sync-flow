export type Role = "doctor" | "patient" | "receptionist" | "pharmacist";

export interface User {
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  phone?: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  blood: string;
  status: string;
  lastVisit: string;
}

export interface Appointment {
  id: string;
  patient: string;
  doctor: string;
  department: string;
  date: string;
  time: string;
  status: string;
}

interface AuthResponse {
  user: User;
  token: string;
}

interface RegisterResponse {
  message: string;
  user: User;
}

const apiFetch = async <T>(path: string, options: RequestInit = {}) => {
  const response = await fetch(`/api${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });

  if (!response.ok) {
    const errorPayload = await response.json().catch(() => null);
    throw new Error(errorPayload?.error || response.statusText || "API request failed");
  }

  return response.json() as Promise<T>;
};

export const registerRequest = (firstName: string, lastName: string, email: string, password: string, role: Role) =>
  apiFetch<RegisterResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify({ firstName, lastName, email, password, role }),
  });

export const loginRequest = (email: string, password: string, role: Role) =>
  apiFetch<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password, role }),
  });

export const fetchPatients = () => apiFetch<Patient[]>("/patients");
export const createPatient = (patient: Omit<Patient, "id" | "lastVisit">) =>
  apiFetch<Patient>("/patients", {
    method: "POST",
    body: JSON.stringify(patient),
  });

export const fetchAppointments = () => apiFetch<Appointment[]>("/appointments");
export const fetchDoctors = () => apiFetch<any[]>("/doctors");
export const bookAppointment = (appointment: Omit<Appointment, "id">) =>
  apiFetch<Appointment>("/appointments/book", {
    method: "POST",
    body: JSON.stringify(appointment),
  });

export interface Invoice {
  id: string;
  patient: string;
  amount: string;
  date: string;
  method: string;
  status: string;
}

export const fetchBilling = () => apiFetch<Invoice[]>("/billing");
export const createInvoice = (invoice: Omit<Invoice, "id" | "date">) =>
  apiFetch<Invoice>("/billing", {
    method: "POST",
    body: JSON.stringify(invoice),
  });

export interface Notification {
  id: number;
  title: string;
  desc: string;
  icon: string;
  type: string;
  time: string;
  read: boolean;
}

export const fetchNotifications = () => apiFetch<Notification[]>("/notifications");
export const markNotificationsRead = () =>
  apiFetch<{ message: string }>("/notifications/read-all", {
    method: "POST",
  });

export interface Medicine {
  id: string;
  name: string;
  category: string;
  stock: number;
  supplier: string;
  expiry: string;
  status: string;
}

export const fetchMedicines = () => apiFetch<Medicine[]>("/medicines");
export const addMedicine = (medicine: Omit<Medicine, "id">) =>
  apiFetch<Medicine>("/medicines", {
    method: "POST",
    body: JSON.stringify(medicine),
  });

export interface Emergency {
  id: string;
  patient: string;
  age: number;
  type: string;
  priority: string;
  time: string;
  status: string;
}

export const fetchEmergencies = () => apiFetch<Emergency[]>("/emergencies");
export const createEmergency = (emergency: Omit<Emergency, "id" | "time">) =>
  apiFetch<Emergency>("/emergencies", {
    method: "POST",
    body: JSON.stringify(emergency),
  });

export const forgotPassword = (email: string) =>
  apiFetch<{ message: string }>("/auth/forgot-password", {
    method: "POST",
    body: JSON.stringify({ email }),
  });

export const updateProfile = (email: string, name: string, phone: string) =>
  apiFetch<{ message: string }>("/auth/profile", {
    method: "PUT",
    body: JSON.stringify({ email, name, phone }),
  });

export const updatePassword = (email: string, currentPassword: string, newPassword: string) =>
  apiFetch<{ message: string }>("/auth/update-password", {
    method: "PUT",
    body: JSON.stringify({ email, currentPassword, newPassword }),
  });
