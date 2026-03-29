"use client";

import React from "react";
import { Building2, Wifi, Wind, Droplets, Dumbbell, BookOpen, Coffee, ShieldCheck, Clock, Phone, Mail, MapPin, BedDouble, Users, Sparkles } from "lucide-react";

const FACILITIES = [
  { icon: Wifi, label: "High-Speed WiFi", desc: "1Gbps fiber available across all rooms and common areas" },
  { icon: Wind, label: "Air Conditioning", desc: "Individual climate control in all premium rooms" },
  { icon: Droplets, label: "24/7 Hot Water", desc: "Continuous hot water supply with solar backup" },
  { icon: Dumbbell, label: "Fitness Center", desc: "Fully equipped gym open 6 AM – 10 PM" },
  { icon: BookOpen, label: "Study Rooms", desc: "Quiet study spaces available round the clock" },
  { icon: Coffee, label: "Common Lounge", desc: "Relaxation area with TV and recreational facilities" },
  { icon: ShieldCheck, label: "24/7 Security", desc: "CCTV surveillance and security personnel on duty" },
  { icon: Sparkles, label: "Housekeeping", desc: "Daily room cleaning and linen change twice a week" },
];

const ROOM_TYPES = [
  { type: "Single Room", capacity: 1, rate: "$450/month", features: ["Private bathroom", "AC", "WiFi", "Mini fridge", "Study desk"], color: "from-[hsl(213_85%_35%)] to-[hsl(213_85%_50%)]" },
  { type: "Double Sharing", capacity: 2, rate: "$350/month", features: ["Shared bathroom", "AC", "WiFi", "2 wardrobes", "Study desks"], color: "from-[hsl(142_70%_32%)] to-[hsl(142_70%_45%)]" },
  { type: "Triple Sharing", capacity: 3, rate: "$250/month", features: ["Shared bathroom", "Fan", "WiFi", "3 beds", "Common table"], color: "from-[hsl(38_92%_35%)] to-[hsl(38_92%_50%)]" },
  { type: "Quad Sharing", capacity: 4, rate: "$200/month", features: ["Common bathroom", "Fan", "WiFi", "4 beds", "Locker space"], color: "from-[hsl(270_50%_33%)] to-[hsl(270_50%_48%)]" },
];

const RULES = [
  "Check-in before 10 PM. Late check-in requires prior supervisor approval.",
  "Visitors are allowed only in common areas between 8 AM – 9 PM.",
  "No smoking, alcohol, or illegal substances on the premises.",
  "Noise must be kept to a minimum after 10 PM.",
  "Residents are responsible for keeping their rooms clean.",
  "Report maintenance issues promptly via the online portal.",
  "Common areas must be vacated and cleaned by midnight.",
  "Pets are not permitted anywhere in the hostel premises.",
  "Monthly rent must be paid by the 5th of each month.",
  "Unauthorized room changes are strictly prohibited.",
];

export default function GuestInfoPage() {
  return (
    <div className="min-h-screen bg-[hsl(var(--background))]">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[hsl(213_85%_25%/0.8)] to-[hsl(199_89%_30%/0.8)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(199_89%_48%/0.3),_transparent_60%)]" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center shadow-xl">
              <Building2 className="h-7 w-7 text-white" />
            </div>
            <div className="text-left">
              <h1 className="text-2xl font-bold text-white">HMS Portal</h1>
              <p className="text-sm text-white/70">Hostel Management System</p>
            </div>
          </div>
          <h2 className="text-5xl font-bold text-white mb-6 leading-tight">
            Your Home<br />
            <span className="text-gradient">Away from Home</span>
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10">
            Modern, safe, and comfortable student accommodation with premium amenities and a supportive community.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/login" className="px-8 py-4 rounded-xl gradient-primary text-white font-semibold hover:opacity-90 transition-opacity shadow-lg">
              Apply Now
            </a>
            <a href="#contact" className="px-8 py-4 rounded-xl border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors">
              Contact Us
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16 space-y-20">
        {/* Facilities */}
        <section>
          <div className="text-center mb-10">
            <h3 className="text-3xl font-bold text-[hsl(var(--foreground))] mb-3">Our Facilities</h3>
            <p className="text-[hsl(var(--muted-foreground))]">Everything you need for a comfortable stay</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FACILITIES.map((facility) => (
              <div key={facility.label} className="p-5 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] hover:border-[hsl(var(--primary)/0.5)] hover:shadow-lg transition-all group">
                <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <facility.icon className="h-5 w-5 text-white" />
                </div>
                <h4 className="font-semibold text-[hsl(var(--foreground))] mb-1">{facility.label}</h4>
                <p className="text-sm text-[hsl(var(--muted-foreground))]">{facility.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Room Types */}
        <section>
          <div className="text-center mb-10">
            <h3 className="text-3xl font-bold text-[hsl(var(--foreground))] mb-3">Room Types</h3>
            <p className="text-[hsl(var(--muted-foreground))]">Choose the accommodation that suits you best</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ROOM_TYPES.map((room) => (
              <div key={room.type} className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className={`h-2 bg-gradient-to-r ${room.color}`} />
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <BedDouble className="h-5 w-5 text-[hsl(var(--primary))]" />
                    <h4 className="font-bold text-[hsl(var(--foreground))]">{room.type}</h4>
                  </div>
                  <p className="text-2xl font-bold text-gradient mb-1">{room.rate}</p>
                  <div className="flex items-center gap-1 text-xs text-[hsl(var(--muted-foreground))] mb-4">
                    <Users className="h-3 w-3" />
                    {room.capacity} person{room.capacity > 1 ? "s" : ""}
                  </div>
                  <ul className="space-y-1.5">
                    {room.features.map(f => (
                      <li key={f} className="text-sm text-[hsl(var(--muted-foreground))] flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--primary))] flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Rules */}
        <section>
          <div className="text-center mb-10">
            <h3 className="text-3xl font-bold text-[hsl(var(--foreground))] mb-3">Hostel Rules</h3>
            <p className="text-[hsl(var(--muted-foreground))]">Please read and follow our guidelines for a harmonious community</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {RULES.map((rule, i) => (
              <div key={i} className="flex items-start gap-3 p-4 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))]">
                <span className="flex-shrink-0 h-6 w-6 rounded-full bg-[hsl(var(--primary)/0.15)] border border-[hsl(var(--primary)/0.3)] text-[hsl(var(--primary))] text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <p className="text-sm text-[hsl(var(--foreground))]">{rule}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-10">
          <div className="text-center mb-10">
            <h3 className="text-3xl font-bold text-[hsl(var(--foreground))] mb-3">Get in Touch</h3>
            <p className="text-[hsl(var(--muted-foreground))]">We're here to answer your questions</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            {[
              { icon: Phone, label: "Phone", value: "+1 (555) 123-4567", sub: "Mon–Sat 8 AM – 6 PM" },
              { icon: Mail, label: "Email", value: "hostel@university.edu", sub: "Reply within 24 hours" },
              { icon: MapPin, label: "Address", value: "123 Campus Drive", sub: "University District, CA 90210" },
            ].map(item => (
              <div key={item.label} className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-3">
                  <item.icon className="h-5 w-5 text-white" />
                </div>
                <p className="text-xs font-semibold text-[hsl(var(--muted-foreground))] uppercase tracking-widest mb-1">{item.label}</p>
                <p className="font-semibold text-[hsl(var(--foreground))]">{item.value}</p>
                <p className="text-sm text-[hsl(var(--muted-foreground))]">{item.sub}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <footer className="border-t border-[hsl(var(--border))] py-6 text-center text-sm text-[hsl(var(--muted-foreground))]">
        <p>© 2025 HMS Portal · Hostel Management System · All rights reserved</p>
        <p className="mt-1">
          <a href="/login" className="text-[hsl(var(--primary))] hover:underline">Student Login</a>
        </p>
      </footer>
    </div>
  );
}
