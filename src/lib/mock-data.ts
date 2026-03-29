import { Room, Student, Complaint, MaintenanceCost, Announcement, ChatMessage } from "./types";

export const mockRooms: Room[] = [
  { id: "r1", number: "101", type: "single", floor: 1, capacity: 1, occupied: 1, status: "occupied", amenities: ["WiFi", "AC", "Private Bathroom"], monthlyRate: 8500, occupants: ["s1"] },
  { id: "r2", number: "102", type: "double", floor: 1, capacity: 2, occupied: 2, status: "occupied", amenities: ["WiFi", "AC", "Shared Bathroom", "Wardrobe"], monthlyRate: 6500, occupants: ["s2", "s3"] },
  { id: "r3", number: "103", type: "double", floor: 1, capacity: 2, occupied: 1, status: "occupied", amenities: ["WiFi", "Fan", "Shared Bathroom"], monthlyRate: 5000, occupants: ["s4"] },
  { id: "r4", number: "201", type: "triple", floor: 2, capacity: 3, occupied: 0, status: "available", amenities: ["WiFi", "AC", "Shared Bathroom", "Study Table"], monthlyRate: 4500, occupants: [] },
  { id: "r5", number: "202", type: "quad", floor: 2, capacity: 4, occupied: 3, status: "occupied", amenities: ["WiFi", "Fan", "Common Bathroom"], monthlyRate: 3500, occupants: ["s5", "s6", "s7"] },
  { id: "r6", number: "203", type: "single", floor: 2, capacity: 1, occupied: 0, status: "maintenance", amenities: ["WiFi", "AC", "Private Bathroom", "Mini Fridge"], monthlyRate: 9500, occupants: [] },
  { id: "r7", number: "301", type: "double", floor: 3, capacity: 2, occupied: 0, status: "available", amenities: ["WiFi", "AC", "Shared Bathroom", "Balcony"], monthlyRate: 7000, occupants: [] },
  { id: "r8", number: "302", type: "triple", floor: 3, capacity: 3, occupied: 3, status: "occupied", amenities: ["WiFi", "Fan", "Common Bathroom"], monthlyRate: 4000, occupants: ["s8", "s9", "s10"] },
];

export const mockStudents: Student[] = [
  { id: "s1", name: "Md. Rahat Hossain", email: "rahat@hostel.edu.bd", phone: "+880-1711-234567", roomNumber: "101", admissionStatus: "approved", joinDate: "2024-09-01", supervisorId: "sup1", avatar: "" },
  { id: "s2", name: "Farhana Akter", email: "farhana@hostel.edu.bd", phone: "+880-1812-345678", roomNumber: "102", admissionStatus: "approved", joinDate: "2024-09-01", supervisorId: "sup1", avatar: "" },
  { id: "s3", name: "Saiful Islam", email: "saiful@hostel.edu.bd", phone: "+880-1913-456789", roomNumber: "102", admissionStatus: "approved", joinDate: "2024-09-15", supervisorId: "sup1" },
  { id: "s4", name: "Nasrin Sultana", email: "nasrin@hostel.edu.bd", phone: "+880-1714-567890", roomNumber: "103", admissionStatus: "approved", joinDate: "2024-10-01", supervisorId: "sup2" },
  { id: "s5", name: "Mizanur Rahman", email: "mizan@hostel.edu.bd", phone: "+880-1815-678901", roomNumber: "202", admissionStatus: "approved", joinDate: "2024-09-01", supervisorId: "sup2" },
  { id: "s6", name: "Sumaiya Begum", email: "sumaiya@hostel.edu.bd", phone: "+880-1916-789012", roomNumber: "202", admissionStatus: "approved", joinDate: "2024-09-20", supervisorId: "sup2" },
  { id: "s7", name: "Ariful Hasan", email: "arif@hostel.edu.bd", phone: "+880-1717-890123", roomNumber: "202", admissionStatus: "approved", joinDate: "2024-10-05", supervisorId: "sup1" },
  { id: "s8", name: "Rahela Khanam", email: "rahela@hostel.edu.bd", phone: "+880-1818-901234", roomNumber: "302", admissionStatus: "approved", joinDate: "2024-09-01", supervisorId: "sup2" },
  { id: "s9", name: "Tanvir Ahmed", email: "tanvir@hostel.edu.bd", phone: "+880-1919-012345", roomNumber: "302", admissionStatus: "approved", joinDate: "2024-11-01", supervisorId: "sup1" },
  { id: "s10", name: "Sharmin Nahar", email: "sharmin@hostel.edu.bd", phone: "+880-1720-123456", roomNumber: "302", admissionStatus: "approved", joinDate: "2025-01-10", supervisorId: "sup2" },
  { id: "s11", name: "Mahmudul Karim", email: "mahmudul@hostel.edu.bd", phone: "+880-1821-234567", roomNumber: null, admissionStatus: "pending", joinDate: "2025-01-15" },
  { id: "s12", name: "Pintu Bhowmik", email: "pintu@hostel.edu.bd", phone: "+880-1922-345678", roomNumber: null, admissionStatus: "rejected", joinDate: "2025-01-05" },
];

export const mockComplaints: Complaint[] = [
  { id: "c1", studentId: "s1", studentName: "Md. Rahat Hossain", roomNumber: "101", category: "Plumbing", description: "The bathroom tap has been dripping all night. Urgent repair needed.", status: "Resolved", createdAt: "2025-01-05", updatedAt: "2025-01-08", supervisorId: "sup1" },
  { id: "c2", studentId: "s2", studentName: "Farhana Akter", roomNumber: "102", category: "Electricity", description: "The electrical socket next to the study desk is not working. Cannot charge my laptop.", status: "In Progress", createdAt: "2025-01-10", updatedAt: "2025-01-12", supervisorId: "sup1" },
  { id: "c3", studentId: "s3", studentName: "Saiful Islam", roomNumber: "102", category: "Noise", description: "Loud music from the next room after 11 PM every night. Disrupting exam preparation.", status: "Pending", createdAt: "2025-01-18", updatedAt: "2025-01-18", supervisorId: "sup1" },
  { id: "c4", studentId: "s4", studentName: "Nasrin Sultana", roomNumber: "103", category: "Cleaning", description: "The common bathroom on the 1st floor hasn't been cleaned for 3 days. Hygiene standards not being maintained.", status: "In Progress", createdAt: "2025-01-15", updatedAt: "2025-01-16", supervisorId: "sup2" },
  { id: "c5", studentId: "s5", studentName: "Mizanur Rahman", roomNumber: "202", category: "Internet", description: "WiFi signal on the 2nd floor is very weak. Having issues with video calls and online classes.", status: "Pending", createdAt: "2025-01-20", updatedAt: "2025-01-20", supervisorId: "sup2" },
  { id: "c6", studentId: "s6", studentName: "Sumaiya Begum", roomNumber: "202", category: "Furniture", description: "The study chair leg is broken — afraid of falling when sitting on it.", status: "Resolved", createdAt: "2024-12-20", updatedAt: "2024-12-22", supervisorId: "sup2" },
  { id: "c7", studentId: "s7", studentName: "Ariful Hasan", roomNumber: "202", category: "Plumbing", description: "No hot water in the morning. Seems like there's an issue with the boiler.", status: "Pending", createdAt: "2025-01-22", updatedAt: "2025-01-22", supervisorId: "sup1" },
  { id: "c8", studentId: "s1", studentName: "Md. Rahat Hossain", roomNumber: "101", category: "Other", description: "Window latch is broken — cannot keep the window shut at night.", status: "Closed", createdAt: "2024-12-10", updatedAt: "2024-12-15", supervisorId: "sup1" },
];

export const mockMaintenanceCosts: MaintenanceCost[] = [
  { id: "m1", description: "Plumbing repair — Room 101", category: "Plumbing", amount: 2800, date: "2025-01-08", status: "paid" },
  { id: "m2", description: "Electrical wiring repair — Floor 1", category: "Electrical", amount: 6500, date: "2025-01-12", status: "paid" },
  { id: "m3", description: "Common area deep cleaning", category: "Cleaning", amount: 3800, date: "2025-01-17", status: "paid" },
  { id: "m4", description: "WiFi router replacement", category: "Internet", amount: 4200, date: "2025-01-20", status: "pending" },
  { id: "m5", description: "Chair replacement — Room 202", category: "Furniture", amount: 1800, date: "2024-12-22", status: "paid" },
  { id: "m6", description: "AC servicing — Rooms 101, 201", category: "HVAC", amount: 9500, date: "2024-12-15", status: "paid" },
  { id: "m7", description: "Corridor B repainting", category: "General", amount: 15000, date: "2024-11-30", status: "paid" },
  { id: "m8", description: "Hot water boiler repair", category: "Plumbing", amount: 5500, date: "2025-01-23", status: "pending" },
];

export const mockAnnouncements: Announcement[] = [
  { id: "a1", title: "Water Supply Interruption", content: "Water supply will be suspended on January 25 from 9 AM to 1 PM for tank cleaning. Please store water in advance.", createdAt: "2025-01-23", author: "Administration", priority: "high" },
  { id: "a2", title: "Visitor Policy Reminder", content: "Visitors may only meet residents in the common room between 8 AM and 9 PM. Sign-in at reception is mandatory.", createdAt: "2025-01-20", author: "Supervisor", priority: "medium" },
  { id: "a3", title: "Laundry Room Hours Update", content: "From February, the laundry room will remain open until 10 PM. Slot bookings available at reception.", createdAt: "2025-01-18", author: "Administration", priority: "low" },
  { id: "a4", title: "Dining Hall Menu Update", content: "The new monthly menu is posted in the dining hall. Feedback forms are available at reception.", createdAt: "2025-01-15", author: "Supervisor", priority: "low" },
];

export const mockChatMessages: ChatMessage[] = [
  { id: "msg1", senderId: "sup1", senderName: "Supervisor Mike", content: "Hello! How can I help you today?", timestamp: "2025-01-22T09:00:00", isOwn: false },
  { id: "msg2", senderId: "s1", senderName: "You", content: "Hi sir, I filed a complaint about the tap in my room — any update on that?", timestamp: "2025-01-22T09:02:00", isOwn: true },
  { id: "msg3", senderId: "sup1", senderName: "Supervisor Mike", content: "Yes, the plumber came this morning and fixed it. How is it now?", timestamp: "2025-01-22T09:05:00", isOwn: false },
  { id: "msg4", senderId: "s1", senderName: "You", content: "It's all good now, sir. Thank you very much!", timestamp: "2025-01-22T09:10:00", isOwn: true },
  { id: "msg5", senderId: "sup1", senderName: "Supervisor Mike", content: "Great! Let me know if you have any other issues. Good luck with your studies!", timestamp: "2025-01-22T09:11:00", isOwn: false },
];

export const complaintTrendData = [
  { month: "Aug", Plumbing: 4, Electricity: 2, Cleaning: 3, Noise: 1, Other: 2 },
  { month: "Sep", Plumbing: 6, Electricity: 3, Cleaning: 5, Noise: 4, Other: 1 },
  { month: "Oct", Plumbing: 3, Electricity: 5, Cleaning: 2, Noise: 3, Other: 3 },
  { month: "Nov", Plumbing: 7, Electricity: 2, Cleaning: 4, Noise: 2, Other: 2 },
  { month: "Dec", Plumbing: 5, Electricity: 4, Cleaning: 6, Noise: 5, Other: 1 },
  { month: "Jan", Plumbing: 3, Electricity: 2, Cleaning: 1, Noise: 1, Other: 1 },
];

export const occupancyData = [
  { name: "Occupied", value: 10, fill: "hsl(213 85% 45%)" },
  { name: "Available", value: 4, fill: "hsl(142 70% 45%)" },
  { name: "Maintenance", value: 2, fill: "hsl(38 92% 50%)" },
];
