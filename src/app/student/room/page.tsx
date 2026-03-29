"use client";

import React from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockRooms, mockStudents, mockAnnouncements } from "@/lib/mock-data";
import { BedDouble, Users, Wifi, Wind, Bath, Calendar, Megaphone, Home } from "lucide-react";

const myRoom = mockRooms.find(r => r.number === "101")!;
const myRoommates = mockStudents.filter(s => s.roomNumber === "101" && s.id !== "s1");

const PRIORITY_BADGE: Record<string, "destructive" | "pending" | "secondary"> = {
  high: "destructive",
  medium: "pending",
  low: "secondary",
};

export default function StudentRoomPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">My Room</h1>
          <p className="text-sm text-[hsl(var(--muted-foreground))] mt-0.5">Your current accommodation details</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Room details */}
          <div className="lg:col-span-2 space-y-4">
            <Card className="overflow-hidden">
              <div className="h-2 gradient-primary" />
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shadow-lg">
                        <Home className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-[hsl(var(--foreground))]">Room {myRoom.number}</h2>
                        <p className="text-[hsl(var(--muted-foreground))] text-sm capitalize">{myRoom.type} · Floor {myRoom.floor}</p>
                      </div>
                    </div>
                  </div>
                  <Badge variant="resolved">Active</Badge>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                  {[
                    { label: "Room Type", value: myRoom.type, icon: BedDouble },
                    { label: "Floor", value: `Floor ${myRoom.floor}`, icon: Home },
                    { label: "Capacity", value: `${myRoom.capacity} person`, icon: Users },
                    { label: "Monthly Rate", value: `$${myRoom.monthlyRate}`, icon: Calendar },
                  ].map(item => (
                    <div key={item.label} className="text-center p-3 rounded-lg bg-[hsl(var(--secondary))]">
                      <item.icon className="h-4 w-4 text-[hsl(var(--primary))] mx-auto mb-1" />
                      <p className="text-sm font-semibold text-[hsl(var(--foreground))]">{item.value}</p>
                      <p className="text-xs text-[hsl(var(--muted-foreground))]">{item.label}</p>
                    </div>
                  ))}
                </div>

                <div>
                  <p className="text-sm font-medium text-[hsl(var(--foreground))] mb-2">Amenities</p>
                  <div className="flex flex-wrap gap-2">
                    {myRoom.amenities.map(amenity => (
                      <span key={amenity} className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--secondary))] text-[hsl(var(--foreground))]">
                        {amenity === "WiFi" && <Wifi className="h-3.5 w-3.5 text-[hsl(var(--primary))]" />}
                        {amenity === "AC" && <Wind className="h-3.5 w-3.5 text-[hsl(var(--accent))]" />}
                        {amenity.includes("Bath") && <Bath className="h-3.5 w-3.5 text-[hsl(var(--success))]" />}
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Roommates */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-[hsl(var(--accent))]" />
                  Roommates ({myRoommates.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                {myRoommates.length === 0 ? (
                  <p className="text-[hsl(var(--muted-foreground))] text-sm py-2">You have no roommates in this room.</p>
                ) : (
                  <div className="space-y-3">
                    {myRoommates.map(r => (
                      <div key={r.id} className="flex items-center gap-3 p-3 rounded-lg bg-[hsl(var(--secondary))] border border-[hsl(var(--border))]">
                        <div className="h-10 w-10 rounded-lg gradient-primary flex items-center justify-center text-xs font-bold text-white">
                          {r.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                        </div>
                        <div>
                          <p className="text-sm font-medium">{r.name}</p>
                          <p className="text-xs text-[hsl(var(--muted-foreground))]">{r.email}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Announcements */}
          <div>
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Megaphone className="h-5 w-5 text-[hsl(38_92%_60%)]" />
                  Announcements
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3">
                  {mockAnnouncements.map(ann => (
                    <div key={ann.id} className="p-3 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--secondary)/0.5)] hover:border-[hsl(var(--primary)/0.4)] transition-colors">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <p className="text-sm font-semibold text-[hsl(var(--foreground))] leading-tight">{ann.title}</p>
                        <Badge variant={PRIORITY_BADGE[ann.priority]} className="flex-shrink-0 text-[10px]">{ann.priority}</Badge>
                      </div>
                      <p className="text-xs text-[hsl(var(--muted-foreground))] line-clamp-2 mb-1.5">{ann.content}</p>
                      <p className="text-[10px] text-[hsl(var(--muted-foreground))]">{ann.author} · {ann.createdAt}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
