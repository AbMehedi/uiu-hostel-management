"use client";

import React, { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { mockRooms, mockStudents, mockComplaints, occupancyData } from "@/lib/mock-data";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend
} from "recharts";
import {
  BedDouble, Users, MessageSquareWarning, DollarSign, TrendingUp, FileText,
  Plus, CheckCircle, XCircle, Download
} from "lucide-react";

const STAT_CARDS = [
  {
    title: "Total Rooms",
    value: "16",
    sub: "4 floors",
    icon: BedDouble,
    color: "from-[hsl(213_85%_35%)] to-[hsl(213_85%_50%)]",
    trend: "+2 this month",
  },
  {
    title: "Occupied Rooms",
    value: "10",
    sub: "62.5% occupancy rate",
    icon: Users,
    color: "from-[hsl(142_70%_32%)] to-[hsl(142_70%_45%)]",
    trend: "+1 this week",
  },
  {
    title: "Active Complaints",
    value: `${mockComplaints.filter(c => c.status === "Pending" || c.status === "In Progress").length}`,
    sub: "Need attention",
    icon: MessageSquareWarning,
    color: "from-[hsl(0_70%_40%)] to-[hsl(0_70%_55%)]",
    trend: "-3 from last week",
  },
  {
    title: "Monthly Revenue",
    value: "৳2,74,500",
    sub: "From 10 occupied rooms",
    icon: DollarSign,
    color: "from-[hsl(38_92%_35%)] to-[hsl(38_92%_50%)]",
    trend: "+৳22,000 this month",
  },
];

const floorData = [
  { floor: "Floor 1", rooms: 3, occupied: 3 },
  { floor: "Floor 2", rooms: 3, occupied: 2 },
  { floor: "Floor 3", rooms: 2, occupied: 2 },
];

const COLORS = ["hsl(213 85% 55%)", "hsl(142 70% 50%)", "hsl(38 92% 55%)"];

function StatCard({ title, value, sub, icon: Icon, color, trend }: (typeof STAT_CARDS)[0]) {
  return (
    <Card className="hover:border-[hsl(var(--primary)/0.4)] hover:shadow-lg hover:shadow-[hsl(var(--primary)/0.05)] transition-all duration-300 group">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
            <Icon className="h-6 w-6 text-white" />
          </div>
          <div className="flex items-center gap-1 text-xs text-[hsl(142_70%_55%)]">
            <TrendingUp className="h-3 w-3" />
            {trend}
          </div>
        </div>
        <p className="text-3xl font-bold text-[hsl(var(--foreground))] mb-1">{value}</p>
        <p className="text-sm font-medium text-[hsl(var(--muted-foreground))]">{title}</p>
        <p className="text-xs text-[hsl(var(--muted-foreground))] mt-0.5">{sub}</p>
      </CardContent>
    </Card>
  );
}

const pendingStudents = mockStudents.filter(s => s.admissionStatus === "pending");

export default function AdminDashboard() {
  const [students, setStudents] = useState(mockStudents);
  const [showAddRoom, setShowAddRoom] = useState(false);
  const [newRoom, setNewRoom] = useState({ number: "", type: "single", floor: "1", rate: "" });

  const handleAdmission = (id: string, status: "approved" | "rejected") => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, admissionStatus: status } : s));
  };

  const handleExportPDF = () => {
    alert("PDF export initiated! (Mock — would generate a room allocation report in production)");
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[hsl(var(--foreground))]">Admin Dashboard</h1>
            <p className="text-sm text-[hsl(var(--muted-foreground))] mt-0.5">Overall view of hostel operations</p>
          </div>
          <Button onClick={handleExportPDF} variant="outline" size="sm">
            <Download className="h-4 w-4" />
            Export PDF
          </Button>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {STAT_CARDS.map(card => <StatCard key={card.title} {...card} />)}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Occupancy Pie */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BedDouble className="h-5 w-5 text-[hsl(var(--primary))]" />
                Room Status Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <Pie
                    data={occupancyData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {occupancyData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index]} stroke="transparent" />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: "hsl(222 35% 12%)", border: "1px solid hsl(217 30% 20%)", borderRadius: "8px", color: "hsl(210 40% 95%)" }}
                    itemStyle={{ color: "hsl(210 40% 95%)" }}
                  />
                  <Legend
                    formatter={(value) => <span style={{ color: "hsl(215 20% 60%)", fontSize: "13px" }}>{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Floor-wise occupancy bar */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart className="h-5 w-5 text-[hsl(var(--accent))]" />
                Occupancy by Floor
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={floorData} barCategoryGap="30%">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(217 30% 20%)" vertical={false} />
                  <XAxis dataKey="floor" tick={{ fill: "hsl(215 20% 60%)", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "hsl(215 20% 60%)", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: "hsl(222 35% 12%)", border: "1px solid hsl(217 30% 20%)", borderRadius: "8px", color: "hsl(210 40% 95%)" }} />
                  <Bar dataKey="rooms" fill="hsl(217 30% 28%)" name="Total Rooms" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="occupied" fill="hsl(213 85% 50%)" name="Occupied" radius={[4, 4, 0, 0]} />
                  <Legend formatter={(v) => <span style={{ color: "hsl(215 20% 60%)", fontSize: "13px" }}>{v}</span>} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Rooms table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <BedDouble className="h-5 w-5 text-[hsl(var(--primary))]" />
                Room Management
              </CardTitle>
              <Button size="sm" onClick={() => setShowAddRoom(true)}>
                <Plus className="h-4 w-4" />
                Add Room
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Room No.</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Floor</TableHead>
                  <TableHead>Occupancy</TableHead>
                  <TableHead>Monthly Rate</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockRooms.map(room => (
                  <TableRow key={room.id}>
                    <TableCell className="font-semibold text-[hsl(var(--foreground))]">#{room.number}</TableCell>
                    <TableCell className="capitalize text-[hsl(var(--muted-foreground))]">{room.type}</TableCell>
                    <TableCell className="text-[hsl(var(--muted-foreground))]">Floor {room.floor}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 rounded-full bg-[hsl(var(--border))] max-w-[80px]">
                          <div
                            className="h-full rounded-full bg-[hsl(var(--primary))]"
                            style={{ width: `${(room.occupied / room.capacity) * 100}%` }}
                          />
                        </div>
                        <span className="text-sm text-[hsl(var(--muted-foreground))]">{room.occupied}/{room.capacity}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">৳{room.monthlyRate.toLocaleString("en-US")}</TableCell>
                    <TableCell>
                      <Badge variant={room.status === "occupied" ? "in-progress" : room.status === "available" ? "resolved" : "warning"}>
                        {room.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Admissions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-[hsl(var(--accent))]" />
              Pending Admissions
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            {pendingStudents.length === 0 ? (
              <p className="text-center py-8 text-[hsl(var(--muted-foreground))]">No pending admissions</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Applied</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {students.filter(s => s.admissionStatus === "pending").map(student => (
                    <TableRow key={student.id}>
                      <TableCell className="font-medium">{student.name}</TableCell>
                      <TableCell className="text-[hsl(var(--muted-foreground))]">{student.email}</TableCell>
                      <TableCell className="text-[hsl(var(--muted-foreground))]">{student.phone}</TableCell>
                      <TableCell className="text-[hsl(var(--muted-foreground))]">{student.joinDate}</TableCell>
                      <TableCell><Badge variant="pending">Pending</Badge></TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="success" onClick={() => handleAdmission(student.id, "approved")}>
                            <CheckCircle className="h-3.5 w-3.5" />
                            Approve
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => handleAdmission(student.id, "rejected")}>
                            <XCircle className="h-3.5 w-3.5" />
                            Reject
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Add Room Dialog */}
      <Dialog open={showAddRoom} onOpenChange={setShowAddRoom}>
        <DialogContent onClose={() => setShowAddRoom(false)} className="max-w-md w-full mx-4">
          <DialogHeader>
            <DialogTitle>Add New Room</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-[hsl(var(--foreground))] mb-1.5 block">Room Number</label>
              <Input placeholder="e.g. 401" value={newRoom.number} onChange={e => setNewRoom(p => ({ ...p, number: e.target.value }))} />
            </div>
            <div>
              <label className="text-sm font-medium text-[hsl(var(--foreground))] mb-1.5 block">Room Type</label>
              <Select value={newRoom.type} onValueChange={v => setNewRoom(p => ({ ...p, type: v }))} options={[{ value: "single", label: "Single" }, { value: "double", label: "Double" }, { value: "triple", label: "Triple" }, { value: "quad", label: "Quad" }]} />
            </div>
            <div>
              <label className="text-sm font-medium text-[hsl(var(--foreground))] mb-1.5 block">Floor</label>
              <Select value={newRoom.floor} onValueChange={v => setNewRoom(p => ({ ...p, floor: v }))} options={[1, 2, 3, 4].map(f => ({ value: String(f), label: `Floor ${f}` }))} />
            </div>
            <div>
              <label className="text-sm font-medium text-[hsl(var(--foreground))] mb-1.5 block">Monthly Rate (৳)</label>
              <Input placeholder="e.g. 5000" type="number" value={newRoom.rate} onChange={e => setNewRoom(p => ({ ...p, rate: e.target.value }))} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddRoom(false)}>Cancel</Button>
            <Button onClick={() => { alert(`Room ${newRoom.number} added! (Mock)`); setShowAddRoom(false); }}>Add Room</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
