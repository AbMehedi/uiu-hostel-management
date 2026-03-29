"use client";

import React from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LogOut, Bell } from "lucide-react";
import { Role } from "@/lib/types";
import { cn } from "@/lib/utils";

const ROLE_BADGE_VARIANT: Record<Role, "default" | "success" | "warning" | "secondary"> = {
  admin: "warning",
  supervisor: "success",
  student: "default",
  guest: "secondary",
};

function getInitials(name: string) {
  return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
}

export default function Header() {
  const { user, logout } = useAuth();
  if (!user) return null;

  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-[hsl(var(--border))] bg-[hsl(var(--card)/0.5)] backdrop-blur-sm">
      <div>
        <h1 className="text-lg font-semibold text-[hsl(var(--foreground))]">Hostel Management System</h1>
        <p className="text-xs text-[hsl(var(--muted-foreground))]">Welcome back, {user.name.split(" ")[0]}</p>
      </div>
      <div className="flex items-center gap-3">
        <button className="relative h-9 w-9 flex items-center justify-center rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--secondary))] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:border-[hsl(var(--primary))] transition-colors">
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[hsl(var(--destructive))]" />
        </button>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--secondary))]">
          <div className={cn(
            "h-7 w-7 rounded-lg gradient-primary flex items-center justify-center text-xs font-bold text-white"
          )}>
            {getInitials(user.name)}
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-medium text-[hsl(var(--foreground))] leading-none">{user.name}</p>
            <Badge variant={ROLE_BADGE_VARIANT[user.role]} className="mt-0.5 text-[10px] px-1.5 py-0">{user.role}</Badge>
          </div>
        </div>

        <Button variant="ghost" size="icon" onClick={logout} title="Logout" className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--destructive))]">
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
}
