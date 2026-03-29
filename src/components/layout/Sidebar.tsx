"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { Role } from "@/lib/types";
import {
  LayoutDashboard,
  BedDouble,
  Users,
  BarChart3,
  MessageSquareWarning,
  UserCheck,
  Home,
  MessageCircle,
  Info,
  ChevronLeft,
  Building2,
  Shield,
} from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
}

const NAV_ITEMS: Record<Role, NavItem[]> = {
  admin: [
    { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { label: "Rooms", href: "/admin/rooms", icon: BedDouble },
    { label: "Students", href: "/admin/students", icon: Users },
    { label: "Reports", href: "/admin/reports", icon: BarChart3 },
  ],
  supervisor: [
    { label: "Complaints", href: "/supervisor/complaints", icon: MessageSquareWarning },
    { label: "My Students", href: "/supervisor/students", icon: UserCheck },
  ],
  student: [
    { label: "My Room", href: "/student/room", icon: Home },
    { label: "Complaints", href: "/student/complaints", icon: MessageSquareWarning },
    { label: "Chat", href: "/student/chat", icon: MessageCircle },
  ],
  guest: [
    { label: "Hostel Info", href: "/guest/info", icon: Info },
  ],
};

const ROLE_LABELS: Record<Role, string> = {
  admin: "Administrator",
  supervisor: "Supervisor",
  student: "Student",
  guest: "Guest",
};

const ROLE_COLORS: Record<Role, string> = {
  admin: "text-[hsl(38_92%_60%)]",
  supervisor: "text-[hsl(142_70%_55%)]",
  student: "text-[hsl(213_85%_65%)]",
  guest: "text-[hsl(var(--muted-foreground))]",
};

const ROLE_ICONS: Record<Role, React.ElementType> = {
  admin: Shield,
  supervisor: UserCheck,
  student: Users,
  guest: Info,
};

export default function Sidebar() {
  const pathname = usePathname();
  const { user } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  if (!user) return null;

  const navItems = NAV_ITEMS[user.role] || [];
  const RoleIcon = ROLE_ICONS[user.role];

  return (
    <aside
      className={cn(
        "relative flex flex-col h-screen bg-[hsl(var(--sidebar-bg))] border-r border-[hsl(var(--sidebar-border))] transition-all duration-300 ease-in-out",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-[hsl(var(--sidebar-border))]">
        <div className="flex-shrink-0 w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-lg">
          <Building2 className="h-5 w-5 text-white" />
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <p className="text-sm font-bold text-[hsl(var(--foreground))] truncate">HMS Portal</p>
            <p className="text-xs text-[hsl(var(--muted-foreground))] truncate">Hostel Management</p>
          </div>
        )}
      </div>

      {/* Role badge */}
      {!collapsed && (
        <div className="mx-3 mt-4 px-3 py-2 rounded-lg bg-[hsl(var(--sidebar-hover))] flex items-center gap-2">
          <RoleIcon className={cn("h-4 w-4 flex-shrink-0", ROLE_COLORS[user.role])} />
          <div className="overflow-hidden">
            <p className="text-xs font-medium text-[hsl(var(--foreground))] truncate">{user.name}</p>
            <p className={cn("text-xs font-semibold truncate", ROLE_COLORS[user.role])}>{ROLE_LABELS[user.role]}</p>
          </div>
        </div>
      )}

      {/* Nav items */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group",
                isActive
                  ? "bg-[hsl(var(--primary)/0.15)] text-[hsl(var(--primary))] border border-[hsl(var(--primary)/0.3)]"
                  : "text-[hsl(var(--sidebar-fg))] hover:bg-[hsl(var(--sidebar-hover))] hover:text-[hsl(var(--foreground))]",
                collapsed && "justify-center"
              )}
              title={collapsed ? item.label : undefined}
            >
              <Icon className={cn("flex-shrink-0 h-5 w-5", isActive ? "text-[hsl(var(--primary))]" : "text-[hsl(var(--muted-foreground))] group-hover:text-[hsl(var(--foreground))]")} />
              {!collapsed && <span className="truncate">{item.label}</span>}
              {isActive && !collapsed && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[hsl(var(--primary))]" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className={cn(
          "absolute -right-3 top-20 z-10 flex h-6 w-6 items-center justify-center rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))] shadow-md transition-all duration-200 hover:text-[hsl(var(--foreground))] hover:border-[hsl(var(--primary))]"
        )}
      >
        <ChevronLeft className={cn("h-3 w-3 transition-transform duration-300", collapsed && "rotate-180")} />
      </button>
    </aside>
  );
}
