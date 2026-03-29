"use client";

import React from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { mockMaintenanceCosts, complaintTrendData } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar
} from "recharts";
import { Download, TrendingUp, DollarSign, AlertTriangle, BarChart3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const COLORS = { Plumbing: "#3b82f6", Electricity: "#f59e0b", Cleaning: "#10b981", Noise: "#ef4444", Other: "#8b5cf6" };

const totalMaintenance = mockMaintenanceCosts.reduce((sum, c) => sum + c.amount, 0);
const paidMaintenance = mockMaintenanceCosts.filter(c => c.status === "paid").reduce((sum, c) => sum + c.amount, 0);

export default function AdminReportsPage() {
  const handleExportPDF = () => {
    alert("PDF report generated! (Mock — in production this would use a PDF library like jsPDF or Puppeteer)");
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Reports & Analytics</h1>
            <p className="text-sm text-[hsl(var(--muted-foreground))] mt-0.5">Hostel performance insights</p>
          </div>
          <Button variant="outline" onClick={handleExportPDF}>
            <Download className="h-4 w-4" />
            Export Full Report
          </Button>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: "Total Maintenance Cost", value: formatCurrency(totalMaintenance), icon: DollarSign, color: "text-[hsl(var(--primary))]" },
            { label: "Paid", value: formatCurrency(paidMaintenance), icon: TrendingUp, color: "text-[hsl(142_70%_55%)]" },
            { label: "Pending", value: formatCurrency(totalMaintenance - paidMaintenance), icon: AlertTriangle, color: "text-[hsl(38_92%_60%)]" },
          ].map(item => (
            <Card key={item.label}>
              <CardContent className="p-5 flex items-center gap-4">
                <item.icon className={`h-8 w-8 ${item.color}`} />
                <div>
                  <p className="text-2xl font-bold text-[hsl(var(--foreground))]">{item.value}</p>
                  <p className="text-sm text-[hsl(var(--muted-foreground))]">{item.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Complaint Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-[hsl(var(--primary))]" />
              Complaint Trends (Aug–Jan)
            </CardTitle>
            <CardDescription>Monthly complaint breakdown by category</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={complaintTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(217 30% 20%)" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: "hsl(215 20% 60%)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "hsl(215 20% 60%)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "hsl(222 35% 12%)", border: "1px solid hsl(217 30% 20%)", borderRadius: "8px", color: "hsl(210 40% 95%)" }} />
                <Legend formatter={v => <span style={{ color: "hsl(215 20% 60%)", fontSize: "13px" }}>{v}</span>} />
                {Object.entries(COLORS).map(([key, color]) => (
                  <Line key={key} type="monotone" dataKey={key} stroke={color} strokeWidth={2} dot={{ fill: color, r: 3 }} activeDot={{ r: 5 }} />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Complaint by category bar */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-[hsl(var(--accent))]" />
              Total Complaints by Category
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={[
                { category: "Plumbing", count: 19 },
                { category: "Electricity", count: 18 },
                { category: "Cleaning", count: 20 },
                { category: "Noise", count: 16 },
                { category: "Other", count: 10 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(217 30% 20%)" vertical={false} />
                <XAxis dataKey="category" tick={{ fill: "hsl(215 20% 60%)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "hsl(215 20% 60%)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "hsl(222 35% 12%)", border: "1px solid hsl(217 30% 20%)", borderRadius: "8px", color: "hsl(210 40% 95%)" }} />
                <Bar dataKey="count" fill="hsl(213 85% 50%)" name="Total" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Maintenance Cost Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-[hsl(38_92%_60%)]" />
                Maintenance Cost Records
              </CardTitle>
              <Button size="sm" variant="outline" onClick={handleExportPDF}>
                <Download className="h-3.5 w-3.5" />
                Export PDF
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Description</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockMaintenanceCosts.map(cost => (
                  <TableRow key={cost.id}>
                    <TableCell className="font-medium">{cost.description}</TableCell>
                    <TableCell className="text-[hsl(var(--muted-foreground))]">{cost.category}</TableCell>
                    <TableCell className="text-[hsl(var(--muted-foreground))]">{cost.date}</TableCell>
                    <TableCell className="font-semibold">{formatCurrency(cost.amount)}</TableCell>
                    <TableCell>
                      <Badge variant={cost.status === "paid" ? "resolved" : "pending"}>
                        {cost.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
