"use client";

import React, { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { mockStudents } from "@/lib/mock-data";
import { Student } from "@/lib/types";
import { Users, Search, CheckCircle, XCircle, UserPlus } from "lucide-react";

export default function AdminStudentsPage() {
  const [students, setStudents] = useState(mockStudents);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  const filtered = students.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()) ||
      (s.roomNumber || "").includes(search);
    const matchStatus = !filterStatus || s.admissionStatus === filterStatus;
    return matchSearch && matchStatus;
  });

  const handleAdmission = (id: string, status: Student["admissionStatus"]) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, admissionStatus: status } : s));
  };

  const counts = {
    approved: students.filter(s => s.admissionStatus === "approved").length,
    pending: students.filter(s => s.admissionStatus === "pending").length,
    rejected: students.filter(s => s.admissionStatus === "rejected").length,
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Student Management</h1>
            <p className="text-sm text-[hsl(var(--muted-foreground))] mt-0.5">{students.length} total students</p>
          </div>
          <Button>
            <UserPlus className="h-4 w-4" />
            New Application
          </Button>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Approved", value: counts.approved, color: "text-[hsl(142_70%_55%)]", bg: "bg-[hsl(142_70%_45%/0.1)] border-[hsl(142_70%_45%/0.3)]" },
            { label: "Pending", value: counts.pending, color: "text-[hsl(38_92%_60%)]", bg: "bg-[hsl(38_92%_50%/0.1)] border-[hsl(38_92%_50%/0.3)]" },
            { label: "Rejected", value: counts.rejected, color: "text-[hsl(var(--destructive))]", bg: "bg-[hsl(var(--destructive)/0.1)] border-[hsl(var(--destructive)/0.3)]" },
          ].map(item => (
            <div key={item.label} className={`rounded-xl border p-4 ${item.bg}`}>
              <p className={`text-3xl font-bold ${item.color}`}>{item.value}</p>
              <p className="text-sm text-[hsl(var(--muted-foreground))]">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[hsl(var(--muted-foreground))]" />
            <Input className="pl-9" placeholder="Search by name, email, room..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus} placeholder="All Status" className="w-40"
            options={[{ value: "", label: "All Status" }, { value: "approved", label: "Approved" }, { value: "pending", label: "Pending" }, { value: "rejected", label: "Rejected" }]} />
        </div>

        <Card>
          <CardContent className="pt-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Room</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map(student => (
                  <TableRow key={student.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center text-xs font-bold text-white">
                          {student.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                        </div>
                        <span className="font-medium">{student.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-[hsl(var(--muted-foreground))]">{student.email}</TableCell>
                    <TableCell className="text-[hsl(var(--muted-foreground))]">{student.phone}</TableCell>
                    <TableCell>
                      {student.roomNumber
                        ? <Badge variant="in-progress">Room {student.roomNumber}</Badge>
                        : <span className="text-[hsl(var(--muted-foreground))] text-sm">Unassigned</span>}
                    </TableCell>
                    <TableCell className="text-[hsl(var(--muted-foreground))]">{student.joinDate}</TableCell>
                    <TableCell>
                      <Badge variant={student.admissionStatus === "approved" ? "resolved" : student.admissionStatus === "pending" ? "pending" : "destructive"}>
                        {student.admissionStatus}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {student.admissionStatus === "pending" && (
                        <div className="flex gap-2">
                          <Button size="sm" variant="success" onClick={() => handleAdmission(student.id, "approved")}>
                            <CheckCircle className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => handleAdmission(student.id, "rejected")}>
                            <XCircle className="h-3 w-3" />
                          </Button>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filtered.length === 0 && (
              <p className="text-center py-8 text-[hsl(var(--muted-foreground))]">No students match your filter</p>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
