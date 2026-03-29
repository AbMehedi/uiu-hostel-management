"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { mockComplaints } from "@/lib/mock-data";
import { Complaint, ComplaintCategory, ComplaintStatus } from "@/lib/types";
import { MessageSquareWarning, Upload, Send, Plus, Home, X } from "lucide-react";

const schema = z.object({
  category: z.string().min(1, "Please select a category"),
  description: z.string().min(20, "Description must be at least 20 characters"),
});
type FormData = z.infer<typeof schema>;

const CATEGORIES: ComplaintCategory[] = ["Plumbing", "Electricity", "Cleaning", "Noise", "Internet", "Furniture", "Other"];

const STATUS_BADGE: Record<ComplaintStatus, "pending" | "in-progress" | "resolved" | "closed"> = {
  Pending: "pending",
  "In Progress": "in-progress",
  Resolved: "resolved",
  Closed: "closed",
};

const roomChangeSchema = z.object({
  preferredType: z.string().min(1, "Select a room type"),
  reason: z.string().min(10, "Please provide a reason"),
});
type RoomChangeData = z.infer<typeof roomChangeSchema>;

export default function StudentComplaintsPage() {
  const myComplaints = mockComplaints.filter(c => c.studentId === "s1");
  const [complaints, setComplaints] = useState(myComplaints);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [activeTab, setActiveTab] = useState<"complaint" | "room-change">("complaint");
  const [submitted, setSubmitted] = useState(false);
  const [roomChangeSubmitted, setRoomChangeSubmitted] = useState(false);

  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });
  const { register: regRc, handleSubmit: hRc, reset: resetRc, setValue: setRcValue, watch: watchRc, formState: { errors: rcErrors } } = useForm<RoomChangeData>({ resolver: zodResolver(roomChangeSchema) });

  const categoryVal = watch("category");
  const rcType = watchRc("preferredType");

  const onSubmit = (data: FormData) => {
    const newComplaint: Complaint = {
      id: `c${Date.now()}`,
      studentId: "s1",
      studentName: "Alex Johnson",
      roomNumber: "101",
      category: data.category as ComplaintCategory,
      description: data.description,
      status: "Pending",
      createdAt: new Date().toISOString().split("T")[0],
      updatedAt: new Date().toISOString().split("T")[0],
      supervisorId: "sup1",
    };
    setComplaints(prev => [newComplaint, ...prev]);
    reset();
    setImageFile(null);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Complaints & Requests</h1>
          <p className="text-sm text-[hsl(var(--muted-foreground))] mt-0.5">Submit issues or request room changes</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 rounded-lg bg-[hsl(var(--secondary))] w-fit border border-[hsl(var(--border))]">
          {[{ key: "complaint", label: "New Complaint", icon: MessageSquareWarning }, { key: "room-change", label: "Room Change Request", icon: Home }].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === tab.key
                  ? "bg-[hsl(var(--primary))] text-white shadow-sm"
                  : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {activeTab === "complaint" ? (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-[hsl(var(--primary))]" />
                  Submit New Complaint
                </CardTitle>
              </CardHeader>
              <CardContent>
                {submitted && (
                  <div className="mb-4 p-3 rounded-lg bg-[hsl(142_70%_45%/0.15)] border border-[hsl(142_70%_45%/0.3)] text-[hsl(142_70%_55%)] text-sm font-medium">
                    ✓ Complaint submitted successfully!
                  </div>
                )}
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Category *</label>
                    <Select
                      value={categoryVal || ""}
                      onValueChange={v => setValue("category", v)}
                      placeholder="Select a category..."
                      options={CATEGORIES.map(c => ({ value: c, label: c }))}
                    />
                    {errors.category && <p className="text-xs text-[hsl(var(--destructive))] mt-1">{errors.category.message}</p>}
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Description *</label>
                    <Textarea
                      {...register("description")}
                      placeholder="Describe the issue in detail..."
                      className="min-h-[120px]"
                    />
                    {errors.description && <p className="text-xs text-[hsl(var(--destructive))] mt-1">{errors.description.message}</p>}
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Attach Photo (optional)</label>
                    <div
                      className="border-2 border-dashed border-[hsl(var(--border))] rounded-lg p-6 text-center hover:border-[hsl(var(--primary)/0.5)] transition-colors cursor-pointer"
                      onClick={() => document.getElementById("file-upload")?.click()}
                    >
                      <input
                        id="file-upload"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={e => setImageFile(e.target.files?.[0] || null)}
                      />
                      {imageFile ? (
                        <div className="flex items-center justify-center gap-2">
                          <span className="text-sm text-[hsl(var(--foreground))]">{imageFile.name}</span>
                          <button type="button" onClick={e => { e.stopPropagation(); setImageFile(null); }}>
                            <X className="h-4 w-4 text-[hsl(var(--muted-foreground))]" />
                          </button>
                        </div>
                      ) : (
                        <>
                          <Upload className="h-8 w-8 text-[hsl(var(--muted-foreground))] mx-auto mb-2" />
                          <p className="text-sm text-[hsl(var(--muted-foreground))]">Click to upload an image</p>
                          <p className="text-xs text-[hsl(var(--muted-foreground))] mt-1">PNG, JPG, WEBP up to 10MB</p>
                        </>
                      )}
                    </div>
                  </div>
                  <Button type="submit" className="w-full" variant="gradient">
                    <Send className="h-4 w-4" />
                    Submit Complaint
                  </Button>
                </form>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Home className="h-5 w-5 text-[hsl(var(--accent))]" />
                  Room Change Request
                </CardTitle>
              </CardHeader>
              <CardContent>
                {roomChangeSubmitted && (
                  <div className="mb-4 p-3 rounded-lg bg-[hsl(142_70%_45%/0.15)] border border-[hsl(142_70%_45%/0.3)] text-[hsl(142_70%_55%)] text-sm font-medium">
                    ✓ Room change request submitted! The admin will review it.
                  </div>
                )}
                <form onSubmit={hRc(data => { setRoomChangeSubmitted(true); resetRc(); setTimeout(() => setRoomChangeSubmitted(false), 4000); })} className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Preferred Room Type *</label>
                    <Select
                      value={rcType || ""}
                      onValueChange={v => setRcValue("preferredType", v)}
                      placeholder="Select type..."
                      options={[{ value: "single", label: "Single" }, { value: "double", label: "Double" }, { value: "triple", label: "Triple" }]}
                    />
                    {rcErrors.preferredType && <p className="text-xs text-[hsl(var(--destructive))] mt-1">{rcErrors.preferredType.message}</p>}
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Reason for Request *</label>
                    <Textarea {...regRc("reason")} placeholder="Explain why you need a room change..." className="min-h-[120px]" />
                    {rcErrors.reason && <p className="text-xs text-[hsl(var(--destructive))] mt-1">{rcErrors.reason.message}</p>}
                  </div>
                  <Button type="submit" className="w-full">
                    <Send className="h-4 w-4" />
                    Submit Request
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}

          {/* My complaints */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquareWarning className="h-5 w-5 text-[hsl(var(--primary))]" />
                My Complaints ({complaints.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                {complaints.map(c => (
                  <div key={c.id} className="p-3 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--secondary)/0.5)] hover:border-[hsl(var(--primary)/0.4)] transition-colors">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[hsl(var(--secondary))] text-[hsl(var(--muted-foreground))]">{c.category}</span>
                      <Badge variant={STATUS_BADGE[c.status]}>{c.status}</Badge>
                    </div>
                    <p className="text-sm text-[hsl(var(--foreground))] line-clamp-2 mt-1">{c.description}</p>
                    <p className="text-xs text-[hsl(var(--muted-foreground))] mt-1.5">Filed: {c.createdAt} · Updated: {c.updatedAt}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
