"use client";

import React, { createContext, useContext, useCallback } from "react";

type Lang = "en";

interface LanguageContextValue {
  lang: Lang;
  toggleLang: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  toggleLang: () => {},
  t: (k) => k,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang: Lang = "en";

  // Language is locked to English — toggle is intentionally a no-op
  const toggleLang = useCallback(() => {}, []);

  const t = useCallback((key: string): string => {
    return (en as Record<string, string>)[key] ?? key;
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

// ─── English ───────────────────────────────────────────────────────────────
const en: Record<string, string> = {
  // Navbar
  "nav.facilities": "Facilities",
  "nav.rooms": "Rooms",
  "nav.rules": "Rules",
  "nav.contact": "Contact",
  "nav.login": "Login",
  "nav.dashboard": "Dashboard",
  "nav.subtitle": "Hostel Management",

  // Hero
  "hero.badge": "United International University (UIU) — Accredited Hostel",
  "hero.title1": "Your Second",
  "hero.title2": "Home",
  "hero.subtitle": "UIU Hostel — Safe, modern amenities and the perfect environment for studying.",
  "hero.cta.portal": "Enter Portal",
  "hero.cta.learn": "Learn More",
  "hero.scroll": "Scroll down",

  // Stats
  "stat.rooms": "Total Rooms",
  "stat.students": "Students",
  "stat.resolved": "Complaints Resolved",
  "stat.security": "Security & Support",

  // Facilities section
  "section.facilities.label": "FACILITIES",
  "section.facilities.title1": "Everything for a",
  "section.facilities.title2": "Comfortable Stay",
  "section.facilities.subtitle": "UIU Hostel offers all modern amenities to make your studies and daily life easier.",
  "fac.wifi.label": "High-Speed WiFi",
  "fac.wifi.desc": "1 Gbps fiber internet in all rooms and common areas",
  "fac.ac.label": "Air Conditioning",
  "fac.ac.desc": "Individual AC in premium rooms — control it yourself",
  "fac.water.label": "24/7 Hot Water",
  "fac.water.desc": "Round-the-clock hot water with solar backup",
  "fac.gym.label": "Gym",
  "fac.gym.desc": "Fully equipped gym, open 6 AM – 10 PM",
  "fac.study.label": "Study Room",
  "fac.study.desc": "Quiet study spaces open around the clock",
  "fac.lounge.label": "Common Lounge",
  "fac.lounge.desc": "Relaxation area with TV and entertainment",
  "fac.security.label": "24/7 Security",
  "fac.security.desc": "CCTV cameras and round-the-clock security guards",
  "fac.cleaning.label": "Cleaning Service",
  "fac.cleaning.desc": "Daily room cleaning, bed change twice a week",

  // Room types section
  "section.rooms.label": "ROOM TYPES",
  "section.rooms.title1": "Pick a Room",
  "section.rooms.title2": "That Fits Your Budget",
  "room.single": "Single Room",
  "room.double": "Double Sharing",
  "room.triple": "Triple Sharing",
  "room.quad": "Quad Sharing",
  "room.person": "person",
  "room.persons": "persons",
  "room.apply": "Apply Now",
  "room.feat.pvtbath": "Private Bathroom",
  "room.feat.sharedbath": "Shared Bathroom",
  "room.feat.commonbath": "Common Bathroom",
  "room.feat.ac": "AC",
  "room.feat.fan": "Fan",
  "room.feat.wifi": "WiFi",
  "room.feat.minifridge": "Mini Fridge",
  "room.feat.studydesk": "Study Desk",
  "room.feat.wardrobe2": "2 Wardrobes",
  "room.feat.wardrobe3": "3 Beds",
  "room.feat.table": "Common Table",
  "room.feat.beds4": "4 Beds",
  "room.feat.locker": "Locker",

  // Rules section
  "section.rules.label": "HOSTEL RULES",
  "section.rules.title1": "A Few Important",
  "section.rules.title2": "Rules to Follow",
  "section.rules.subtitle": "Following these rules is mandatory to maintain a peaceful and harmonious community.",
  "rule.1": "Keep noise down after 10 PM — be mindful of neighbouring rooms.",
  "rule.2": "Visitors are only allowed in the common room between 8 AM – 9 PM.",
  "rule.3": "Smoking, alcohol, and illegal substances are strictly prohibited inside the hostel.",
  "rule.4": "Inform the supervisor in advance if you need to enter after 10 PM.",
  "rule.5": "Each resident is personally responsible for keeping their room clean.",
  "rule.6": "Report any maintenance issue on the portal promptly — don't delay.",
  "rule.7": "Monthly rent must be paid by the 5th of each month.",
  "rule.8": "No pets are allowed anywhere on the hostel premises.",
  "rule.9": "Changing rooms without admin approval is strictly not allowed.",
  "rule.10": "Leave common areas clean after use.",

  // Contact section
  "section.contact.label": "CONTACT",
  "section.contact.title1": "Talk to",
  "section.contact.title2": "Us",
  "contact.phone.label": "Phone",
  "contact.phone.sub": "Mon–Sat 8 AM – 6 PM",
  "contact.email.label": "Email",
  "contact.email.sub": "Reply within 24 hours",
  "contact.address.label": "Address",
  "contact.address.value": "Madani Avenue, Natunbajar",
  "contact.address.sub": "Badda, Dhaka-1212",

  // CTA Banner
  "cta.title": "Want to Enrol?",
  "cta.subtitle": "Login to the portal now and book your preferred room.",
  "cta.button": "Apply Today",

  // Footer
  "footer.login": "Student Login",
  "footer.contact": "Contact",
  "footer.copy": "© 2025 HMS Portal · United International University (UIU) · All rights reserved",

  // Login page
  "login.back": "Back to Home",
  "login.title": "Login",
  "login.subtitle": "Who are you? Pick your role",
  "login.admin.label": "Admin",
  "login.admin.desc": "Rooms, students & reports — full access to everything",
  "login.supervisor.label": "Supervisor",
  "login.supervisor.desc": "Manage complaints and look after your students",
  "login.student.label": "Student",
  "login.student.desc": "Check your room, file complaints and chat with supervisor",
  "login.demo": "Demo mode — click any role, no separate password needed.",
  "login.button": "Enter Portal",
  "login.org": "United International University (UIU)",
  "login.address": "Madani Avenue, Natunbajar, Badda, Dhaka-1212, Bangladesh",
  "login.stat.rooms": "Total Rooms",
  "login.stat.students": "Students",
  "login.stat.resolved": "Resolution Rate",
  "login.stat.uptime": "Uptime",
  "login.tagline": "A unified platform for admins, supervisors and students to manage hostel operations efficiently.",

  // Sidebar
  "sidebar.admin.dashboard": "Dashboard",
  "sidebar.admin.rooms": "Rooms",
  "sidebar.admin.students": "Students",
  "sidebar.admin.reports": "Reports",
  "sidebar.supervisor.complaints": "Complaints",
  "sidebar.supervisor.students": "Students",
  "sidebar.student.room": "My Room",
  "sidebar.student.complaints": "Complaints",
  "sidebar.student.chat": "Chat",
  "sidebar.collapse": "Collapse",

  // Header
  "header.logout": "Logout",

  // Admin Dashboard
  "admin.dashboard.title": "Admin Dashboard",
  "admin.dashboard.subtitle": "Overall view of hostel operations",
  "admin.stat.rooms": "Total Rooms",
  "admin.stat.floors": "4 floors",
  "admin.stat.occupied": "Occupied Rooms",
  "admin.stat.occupancy": "62.5% occupancy rate",
  "admin.stat.complaints": "Active Complaints",
  "admin.stat.attention": "Need attention",
  "admin.stat.revenue": "Monthly Revenue",
  "admin.stat.from": "From 10 occupied rooms",
  "admin.trend.rooms": "+2 this month",
  "admin.trend.occupied": "+1 this week",
  "admin.trend.complaints": "-3 from last week",
  "admin.trend.revenue": "+৳22,000 this month",
  "admin.chart.pie": "Room Status Distribution",
  "admin.chart.bar": "Occupancy by Floor",
  "admin.table.room": "Room No.",
  "admin.table.type": "Type",
  "admin.table.floor": "Floor",
  "admin.table.occupancy": "Occupancy",
  "admin.table.rate": "Monthly Rate",
  "admin.table.status": "Status",
  "admin.rooms.title": "Room Management",
  "admin.rooms.add": "Add Room",
  "admin.admissions.title": "Pending Admissions",
  "admin.admissions.empty": "No pending admissions",
  "admin.admissions.name": "Name",
  "admin.admissions.email": "Email",
  "admin.admissions.phone": "Phone",
  "admin.admissions.applied": "Applied",
  "admin.admissions.status": "Status",
  "admin.admissions.actions": "Actions",
  "admin.admissions.approve": "Approve",
  "admin.admissions.reject": "Reject",
  "admin.pdf": "Export PDF",
  "admin.floor.label": "Floor",
};
