export type Role = "admin" | "supervisor" | "student" | "guest";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  roomNumber?: string;
  supervisorId?: string;
}

export interface Room {
  id: string;
  number: string;
  type: "single" | "double" | "triple" | "quad";
  floor: number;
  capacity: number;
  occupied: number;
  status: "available" | "occupied" | "maintenance";
  amenities: string[];
  monthlyRate: number;
  occupants: string[];
}

export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  roomNumber: string | null;
  admissionStatus: "pending" | "approved" | "rejected";
  joinDate: string;
  supervisorId?: string;
  avatar?: string;
}

export type ComplaintCategory = "Plumbing" | "Electricity" | "Cleaning" | "Noise" | "Internet" | "Furniture" | "Other";
export type ComplaintStatus = "Pending" | "In Progress" | "Resolved" | "Closed";

export interface Complaint {
  id: string;
  studentId: string;
  studentName: string;
  roomNumber: string;
  category: ComplaintCategory;
  description: string;
  status: ComplaintStatus;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
  supervisorId?: string;
}

export interface MaintenanceCost {
  id: string;
  description: string;
  category: string;
  amount: number;
  date: string;
  status: "paid" | "pending";
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  author: string;
  priority: "low" | "medium" | "high";
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: string;
  isOwn: boolean;
}
