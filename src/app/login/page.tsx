"use client";

import React from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Role } from "@/lib/types";
import { Building2, Shield, UserCheck, Users, ArrowRight, Lock, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const ROLES: { role: Role; label: string; description: string; icon: React.ElementType; color: string }[] = [
  { role: "admin", label: "Administrator", description: "Rooms, students & reports — full access to everything", icon: Shield, color: "from-[hsl(38_92%_35%)] to-[hsl(38_92%_50%)]" },
  { role: "supervisor", label: "Supervisor", description: "Manage complaints and look after your students", icon: UserCheck, color: "from-[hsl(142_70%_32%)] to-[hsl(142_70%_45%)]" },
  { role: "student", label: "Student", description: "Check your room, file complaints and chat with supervisor", icon: Users, color: "from-[hsl(213_85%_35%)] to-[hsl(213_85%_50%)]" },
];

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const [selected, setSelected] = React.useState<Role | null>(null);

  if (isAuthenticated) return null;

  return (
    <div className="min-h-screen flex bg-[hsl(var(--background))]">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 bg-[hsl(var(--sidebar-bg))] border-r border-[hsl(var(--border))] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[hsl(213_85%_45%/0.15)] via-transparent to-[hsl(199_89%_48%/0.1)]" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-[hsl(142_70%_45%/0.05)] rounded-full blur-3xl" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-11 h-11 rounded-xl gradient-primary flex items-center justify-center shadow-lg">
              <Building2 className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="font-bold text-[hsl(var(--foreground))]">HMS Portal</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">Hostel Management System</p>
            </div>
          </div>
          <h1 className="text-4xl font-bold leading-tight mb-4">
            <span className="text-gradient">Modern Hostel</span><br />
            <span className="text-[hsl(var(--foreground))]">Management Portal</span>
          </h1>
          <p className="text-[hsl(var(--muted-foreground))] text-base leading-relaxed mb-8">
            A unified platform for admins, supervisors and students to manage hostel operations efficiently.
          </p>
          <div className="p-4 rounded-xl bg-[hsl(var(--primary)/0.08)] border border-[hsl(var(--primary)/0.2)]">
            <p className="text-sm text-[hsl(var(--primary))] font-semibold mb-1">🏫 United International University (UIU)</p>
            <p className="text-xs text-[hsl(var(--muted-foreground))]">Madani Avenue, Natunbajar, Badda, Dhaka-1212, Bangladesh</p>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-2 gap-4">
          {[
            { label: "Total Rooms", value: "120+" },
            { label: "Students", value: "350+" },
            { label: "Resolution Rate", value: "98%" },
            { label: "Uptime", value: "99.9%" },
          ].map(stat => (
            <div key={stat.label} className="glass rounded-xl p-4">
              <p className="text-2xl font-bold text-gradient">{stat.value}</p>
              <p className="text-sm text-[hsl(var(--muted-foreground))] mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md animate-slide-up">
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center">
              <Building2 className="h-5 w-5 text-white" />
            </div>
            <p className="font-bold text-[hsl(var(--foreground))]">HMS Portal</p>
          </div>

          {/* Back to home */}
          <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors mb-6 group">
            <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-0.5 transition-transform" />
            Back to Home
          </Link>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-[hsl(var(--foreground))] mb-2">Login</h2>
            <p className="text-[hsl(var(--muted-foreground))]">Who are you? Pick your role</p>
          </div>

          <div className="space-y-3 mb-6">
            {ROLES.map(({ role, label, description, icon: Icon, color }) => (
              <button
                key={role}
                id={`role-${role}`}
                onClick={() => setSelected(role)}
                className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all duration-200 text-left group ${
                  selected === role
                    ? "border-[hsl(var(--primary))] bg-[hsl(var(--primary)/0.1)]"
                    : "border-[hsl(var(--border))] bg-[hsl(var(--card))] hover:border-[hsl(var(--primary)/0.5)] hover:bg-[hsl(var(--secondary))]"
                }`}
              >
                <div className={`w-11 h-11 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-105 transition-transform`}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[hsl(var(--foreground))]">{label}</p>
                  <p className="text-xs text-[hsl(var(--muted-foreground))] truncate">{description}</p>
                </div>
                {selected === role && (
                  <div className="h-2.5 w-2.5 rounded-full bg-[hsl(var(--primary))] flex-shrink-0 ring-4 ring-[hsl(var(--primary)/0.2)]" />
                )}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 mb-6 p-3 rounded-lg bg-[hsl(var(--secondary))] border border-[hsl(var(--border))]">
            <Lock className="h-4 w-4 text-[hsl(var(--muted-foreground))] flex-shrink-0" />
            <p className="text-xs text-[hsl(var(--muted-foreground))]">
              Demo mode — click any role, no separate password needed.
            </p>
          </div>

          <Button
            id="enter-portal-btn"
            onClick={() => selected && login(selected)}
            disabled={!selected}
            className="w-full h-12 text-base"
            variant="gradient"
          >
            Enter Portal
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
