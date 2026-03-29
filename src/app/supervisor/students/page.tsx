"use client";

import React from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { mockStudents, mockComplaints } from "@/lib/mock-data";
import { Phone, Mail, Home, MessageSquareWarning } from "lucide-react";

export default function SupervisorStudentsPage() {
  const students = mockStudents.filter(s => s.supervisorId === "sup1" && s.admissionStatus === "approved");

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">My Students</h1>
          <p className="text-sm text-[hsl(var(--muted-foreground))] mt-0.5">{students.length} students under your supervision</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {students.map(student => {
            const studentComplaints = mockComplaints.filter(c => c.studentId === student.id);
            const activeComplaints = studentComplaints.filter(c => c.status === "Pending" || c.status === "In Progress");
            return (
              <Card key={student.id} className="hover:border-[hsl(var(--primary)/0.4)] transition-all">
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
                      {student.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h3 className="font-semibold text-[hsl(var(--foreground))] truncate">{student.name}</h3>
                        {activeComplaints.length > 0 && (
                          <Badge variant="pending" className="flex-shrink-0">
                            <MessageSquareWarning className="h-2.5 w-2.5 mr-1" />
                            {activeComplaints.length} active
                          </Badge>
                        )}
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 text-xs text-[hsl(var(--muted-foreground))]">
                          <Mail className="h-3 w-3" />{student.email}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-[hsl(var(--muted-foreground))]">
                          <Phone className="h-3 w-3" />{student.phone}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-[hsl(var(--muted-foreground))]">
                          <Home className="h-3 w-3" />{student.roomNumber ? `Room ${student.roomNumber}` : "No room assigned"}
                        </div>
                      </div>
                    </div>
                  </div>
                  {studentComplaints.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-[hsl(var(--border))]">
                      <p className="text-xs text-[hsl(var(--muted-foreground))] mb-2">Recent Complaints</p>
                      <div className="space-y-1">
                        {studentComplaints.slice(0, 2).map(c => (
                          <div key={c.id} className="flex items-center justify-between text-xs">
                            <span className="text-[hsl(var(--foreground))]">{c.category}</span>
                            <Badge variant={c.status === "Pending" ? "pending" : c.status === "In Progress" ? "in-progress" : "resolved"} className="text-[10px]">
                              {c.status}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
