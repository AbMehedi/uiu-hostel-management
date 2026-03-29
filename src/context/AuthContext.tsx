"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { User, Role } from "@/lib/types";

interface AuthContextValue {
  user: User | null;
  login: (role: Role) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const DEMO_USERS: Record<Role, User> = {
  admin: { id: "admin1", name: "Dr. Sarah Mitchell", email: "admin@hostel.edu.bd", role: "admin" },
  supervisor: { id: "sup1", name: "Mike Thompson", email: "supervisor@hostel.edu.bd", role: "supervisor" },
  student: { id: "s1", name: "Md. Rahat Hossain", email: "rahat@hostel.edu.bd", role: "student", roomNumber: "101" },
  guest: { id: "guest1", name: "Guest Visitor", email: "guest@hostel.edu.bd", role: "guest" },
};

const AuthContext = createContext<AuthContextValue>({
  user: null,
  login: () => {},
  logout: () => {},
  isAuthenticated: false,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  const login = useCallback((role: Role) => {
    const demoUser = DEMO_USERS[role];
    setUser(demoUser);
    const redirectMap: Partial<Record<Role, string>> = {
      admin: "/admin/dashboard",
      supervisor: "/supervisor/complaints",
      student: "/student/room",
    };
    router.push(redirectMap[role] || "/");
  }, [router]);

  const logout = useCallback(() => {
    setUser(null);
    router.push("/login");
  }, [router]);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
