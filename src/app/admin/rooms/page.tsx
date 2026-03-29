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
import { mockRooms, mockStudents } from "@/lib/mock-data";
import { Room } from "@/lib/types";
import { BedDouble, Plus, Search, Users, Wifi, Wind, Bath } from "lucide-react";

const TYPE_CAPACITY: Record<string, number> = { single: 1, double: 2, triple: 3, quad: 4 };

export default function AdminRoomsPage() {
  const [rooms, setRooms] = useState(mockRooms);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterType, setFilterType] = useState("");
  const [showAddRoom, setShowAddRoom] = useState(false);
  const [showAssign, setShowAssign] = useState<Room | null>(null);
  const [selectedStudentId, setSelectedStudentId] = useState("");
  const [newRoom, setNewRoom] = useState({ number: "", type: "single", floor: "1", rate: "350", amenities: "" });

  const filtered = rooms.filter(r => {
    const matchSearch = r.number.includes(search) || r.type.includes(search.toLowerCase());
    const matchStatus = !filterStatus || r.status === filterStatus;
    const matchType = !filterType || r.type === filterType;
    return matchSearch && matchStatus && matchType;
  });

  const unassignedStudents = mockStudents.filter(s => s.admissionStatus === "approved" && !s.roomNumber);

  const handleAddRoom = () => {
    const cap = TYPE_CAPACITY[newRoom.type];
    const r: Room = {
      id: `r${Date.now()}`,
      number: newRoom.number,
      type: newRoom.type as Room["type"],
      floor: parseInt(newRoom.floor),
      capacity: cap,
      occupied: 0,
      status: "available",
      amenities: newRoom.amenities.split(",").map(a => a.trim()).filter(Boolean),
      monthlyRate: parseFloat(newRoom.rate) || 0,
      occupants: [],
    };
    setRooms(prev => [...prev, r]);
    setShowAddRoom(false);
    setNewRoom({ number: "", type: "single", floor: "1", rate: "350", amenities: "" });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Room Management</h1>
            <p className="text-sm text-[hsl(var(--muted-foreground))] mt-0.5">{rooms.length} rooms total · {rooms.filter(r => r.status === "available").length} available</p>
          </div>
          <Button onClick={() => setShowAddRoom(true)}>
            <Plus className="h-4 w-4" />
            Add Room
          </Button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[hsl(var(--muted-foreground))]" />
            <Input className="pl-9" placeholder="Search rooms..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus} placeholder="All Status" className="w-40"
            options={[{ value: "", label: "All Status" }, { value: "available", label: "Available" }, { value: "occupied", label: "Occupied" }, { value: "maintenance", label: "Maintenance" }]} />
          <Select value={filterType} onValueChange={setFilterType} placeholder="All Types" className="w-40"
            options={[{ value: "", label: "All Types" }, { value: "single", label: "Single" }, { value: "double", label: "Double" }, { value: "triple", label: "Triple" }, { value: "quad", label: "Quad" }]} />
        </div>

        {/* Rooms grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map(room => (
            <Card key={room.id} className={`hover:border-[hsl(var(--primary)/0.5)] transition-all duration-200 ${room.status === "maintenance" ? "opacity-60" : ""}`}>
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-xl font-bold text-[hsl(var(--foreground))]">#{room.number}</p>
                    <p className="text-xs text-[hsl(var(--muted-foreground))] capitalize">{room.type} · Floor {room.floor}</p>
                  </div>
                  <Badge variant={room.status === "occupied" ? "in-progress" : room.status === "available" ? "resolved" : "warning"}>
                    {room.status}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <Users className="h-3.5 w-3.5 text-[hsl(var(--muted-foreground))]" />
                  <div className="flex-1 h-1.5 rounded-full bg-[hsl(var(--border))]">
                    <div className="h-full rounded-full bg-[hsl(var(--primary))] transition-all" style={{ width: `${(room.occupied / room.capacity) * 100}%` }} />
                  </div>
                  <span className="text-xs text-[hsl(var(--muted-foreground))]">{room.occupied}/{room.capacity}</span>
                </div>
                <div className="flex flex-wrap gap-1 mb-3">
                  {room.amenities.slice(0, 3).map(a => (
                    <span key={a} className="text-[10px] px-1.5 py-0.5 rounded-md bg-[hsl(var(--secondary))] text-[hsl(var(--muted-foreground))]">{a}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-[hsl(var(--primary))]">${room.monthlyRate}/mo</p>
                  {room.status === "available" && (
                    <Button size="sm" variant="outline" onClick={() => setShowAssign(room)}>
                      <Users className="h-3 w-3" />
                      Assign
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Add Room Dialog */}
      <Dialog open={showAddRoom} onOpenChange={setShowAddRoom}>
        <DialogContent onClose={() => setShowAddRoom(false)} className="max-w-md w-full mx-4">
          <DialogHeader><DialogTitle>Add New Room</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block">Room Number</label>
              <Input placeholder="e.g. 401" value={newRoom.number} onChange={e => setNewRoom(p => ({ ...p, number: e.target.value }))} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Type</label>
                <Select value={newRoom.type} onValueChange={v => setNewRoom(p => ({ ...p, type: v }))} options={[{ value: "single", label: "Single" }, { value: "double", label: "Double" }, { value: "triple", label: "Triple" }, { value: "quad", label: "Quad" }]} />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Floor</label>
                <Select value={newRoom.floor} onValueChange={v => setNewRoom(p => ({ ...p, floor: v }))} options={[1, 2, 3, 4].map(f => ({ value: String(f), label: `Floor ${f}` }))} />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Monthly Rate ($)</label>
              <Input placeholder="350" type="number" value={newRoom.rate} onChange={e => setNewRoom(p => ({ ...p, rate: e.target.value }))} />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Amenities (comma separated)</label>
              <Input placeholder="WiFi, AC, Shared Bath" value={newRoom.amenities} onChange={e => setNewRoom(p => ({ ...p, amenities: e.target.value }))} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddRoom(false)}>Cancel</Button>
            <Button onClick={handleAddRoom} disabled={!newRoom.number}>Add Room</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Assign Student Dialog */}
      <Dialog open={!!showAssign} onOpenChange={open => !open && setShowAssign(null)}>
        <DialogContent onClose={() => setShowAssign(null)} className="max-w-md w-full mx-4">
          <DialogHeader><DialogTitle>Assign Student to Room #{showAssign?.number}</DialogTitle></DialogHeader>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Select Student</label>
            <Select
              value={selectedStudentId}
              onValueChange={setSelectedStudentId}
              placeholder="Choose a student..."
              options={unassignedStudents.map(s => ({ value: s.id, label: s.name }))}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAssign(null)}>Cancel</Button>
            <Button onClick={() => { alert(`Student assigned to Room ${showAssign?.number}! (Mock)`); setShowAssign(null); }} disabled={!selectedStudentId}>Assign</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
