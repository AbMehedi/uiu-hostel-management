"use client";

import React, { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { mockComplaints, mockStudents } from "@/lib/mock-data";
import { Complaint, ComplaintStatus } from "@/lib/types";
import { MessageSquareWarning, Search, ArrowRight, CheckCircle, Clock, Users } from "lucide-react";

const STATUS_FLOW: Record<ComplaintStatus, ComplaintStatus | null> = {
  Pending: "In Progress",
  "In Progress": "Resolved",
  Resolved: "Closed",
  Closed: null,
};

const STATUS_BADGE: Record<ComplaintStatus, "pending" | "in-progress" | "resolved" | "closed"> = {
  Pending: "pending",
  "In Progress": "in-progress",
  Resolved: "resolved",
  Closed: "closed",
};

export default function SupervisorComplaintsPage() {
  const [complaints, setComplaints] = useState(mockComplaints);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterCategory, setFilterCategory] = useState("");

  const filtered = complaints.filter(c => {
    const matchSearch = c.studentName.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase()) ||
      c.roomNumber.includes(search);
    const matchStatus = !filterStatus || c.status === filterStatus;
    const matchCat = !filterCategory || c.category === filterCategory;
    return matchSearch && matchStatus && matchCat;
  });

  const updateStatus = (id: string) => {
    setComplaints(prev => prev.map(c => {
      if (c.id !== id) return c;
      const next = STATUS_FLOW[c.status];
      return next ? { ...c, status: next, updatedAt: new Date().toISOString().split("T")[0] } : c;
    }));
  };

  const supervisorStudents = mockStudents.filter(s => s.supervisorId === "sup1" && s.admissionStatus === "approved");

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Complaint Management</h1>
          <p className="text-sm text-[hsl(var(--muted-foreground))] mt-0.5">
            {complaints.filter(c => c.status === "Pending").length} pending · {complaints.filter(c => c.status === "In Progress").length} in progress
          </p>
        </div>

        {/* Status summary pills */}
        <div className="flex flex-wrap gap-3">
          {(["Pending", "In Progress", "Resolved", "Closed"] as ComplaintStatus[]).map(status => {
            const count = complaints.filter(c => c.status === status).length;
            return (
              <button
                key={status}
                onClick={() => setFilterStatus(filterStatus === status ? "" : status)}
                className={`px-4 py-2 rounded-full border text-sm font-medium transition-all ${
                  filterStatus === status
                    ? "border-[hsl(var(--primary))] bg-[hsl(var(--primary)/0.15)] text-[hsl(var(--primary))]"
                    : "border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))] hover:border-[hsl(var(--primary)/0.5)]"
                }`}
              >
                <Badge variant={STATUS_BADGE[status]} className="mr-2">{count}</Badge>
                {status}
              </button>
            );
          })}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[hsl(var(--muted-foreground))]" />
            <Input className="pl-9" placeholder="Search complaints..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <Select value={filterCategory} onValueChange={setFilterCategory} placeholder="All Categories" className="w-48"
            options={[{ value: "", label: "All Categories" }, ...(["Plumbing", "Electricity", "Cleaning", "Noise", "Internet", "Furniture", "Other"] as string[]).map(c => ({ value: c, label: c }))]} />
        </div>

        {/* Complaints table */}
        <Card>
          <CardContent className="pt-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Room</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Filed</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map(complaint => {
                  const nextStatus = STATUS_FLOW[complaint.status];
                  return (
                    <TableRow key={complaint.id}>
                      <TableCell className="font-medium">{complaint.studentName}</TableCell>
                      <TableCell className="text-[hsl(var(--muted-foreground))]">#{complaint.roomNumber}</TableCell>
                      <TableCell>
                        <span className="text-xs px-2 py-0.5 rounded-md bg-[hsl(var(--secondary))] text-[hsl(var(--muted-foreground))]">{complaint.category}</span>
                      </TableCell>
                      <TableCell className="max-w-[200px] truncate text-[hsl(var(--muted-foreground))] text-sm">{complaint.description}</TableCell>
                      <TableCell className="text-[hsl(var(--muted-foreground))] text-sm">{complaint.createdAt}</TableCell>
                      <TableCell>
                        <Badge variant={STATUS_BADGE[complaint.status]}>{complaint.status}</Badge>
                      </TableCell>
                      <TableCell>
                        {nextStatus ? (
                          <Button size="sm" variant="outline" onClick={() => updateStatus(complaint.id)}>
                            <ArrowRight className="h-3 w-3" />
                            {nextStatus}
                          </Button>
                        ) : (
                          <span className="text-xs text-[hsl(var(--muted-foreground))]">Closed</span>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
            {filtered.length === 0 && <p className="text-center py-8 text-[hsl(var(--muted-foreground))]">No complaints match your filter</p>}
          </CardContent>
        </Card>

        {/* Assigned Students */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-[hsl(var(--accent))]" />
              My Assigned Students ({supervisorStudents.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {supervisorStudents.map(student => (
                <div key={student.id} className="flex items-center gap-3 p-3 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--secondary)/0.5)]">
                  <div className="h-9 w-9 rounded-lg gradient-primary flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                    {student.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{student.name}</p>
                    <p className="text-xs text-[hsl(var(--muted-foreground))]">
                      {student.roomNumber ? `Room ${student.roomNumber}` : "Unassigned"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
