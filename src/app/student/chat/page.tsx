"use client";

import React, { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { mockChatMessages } from "@/lib/mock-data";
import { ChatMessage } from "@/lib/types";
import { MessageCircle, Send } from "lucide-react";
import { cn } from "@/lib/utils";

export default function StudentChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(mockChatMessages);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;
    const msg: ChatMessage = {
      id: `msg${Date.now()}`,
      senderId: "s1",
      senderName: "You",
      content: input.trim(),
      timestamp: new Date().toISOString(),
      isOwn: true,
    };
    setMessages(prev => [...prev, msg]);
    setInput("");

    // Simulate supervisor reply after 1.2s
    setTimeout(() => {
      const reply: ChatMessage = {
        id: `msg${Date.now() + 1}`,
        senderId: "sup1",
        senderName: "Supervisor Mike",
        content: "I've noted your message. I'll look into it and get back to you shortly.",
        timestamp: new Date().toISOString(),
        isOwn: false,
      };
      setMessages(prev => [...prev, reply]);
    }, 1200);
  };

  const formatTime = (ts: string) => {
    return new Date(ts).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <DashboardLayout>
      <div className="space-y-4 max-w-2xl mx-auto">
        <div>
          <h1 className="text-2xl font-bold">Chat with Supervisor</h1>
          <p className="text-sm text-[hsl(var(--muted-foreground))] mt-0.5">Direct messaging with Supervisor Mike Thompson</p>
        </div>

        {/* Chat window */}
        <Card className="flex flex-col" style={{ height: "calc(100vh - 220px)" }}>
          {/* Header */}
          <div className="flex items-center gap-3 px-5 py-4 border-b border-[hsl(var(--border))]">
            <div className="relative">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[hsl(142_70%_32%)] to-[hsl(142_70%_45%)] flex items-center justify-center text-sm font-bold text-white">MT</div>
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-[hsl(142_70%_45%)] border-2 border-[hsl(var(--card))]" />
            </div>
            <div>
              <p className="font-semibold text-sm">Supervisor Mike Thompson</p>
              <p className="text-xs text-[hsl(142_70%_55%)]">● Online</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
            {messages.map(msg => (
              <div key={msg.id} className={cn("flex items-end gap-2", msg.isOwn ? "flex-row-reverse" : "flex-row")}>
                {!msg.isOwn && (
                  <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-[hsl(142_70%_32%)] to-[hsl(142_70%_45%)] flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0 mb-1">
                    MT
                  </div>
                )}
                <div className={cn(
                  "max-w-[75%] px-4 py-2.5 rounded-2xl text-sm",
                  msg.isOwn
                    ? "gradient-primary text-white rounded-br-sm"
                    : "bg-[hsl(var(--secondary))] text-[hsl(var(--foreground))] rounded-bl-sm border border-[hsl(var(--border))]"
                )}>
                  <p>{msg.content}</p>
                  <p className={cn("text-[10px] mt-1", msg.isOwn ? "text-white/70 text-right" : "text-[hsl(var(--muted-foreground))]")}>
                    {formatTime(msg.timestamp)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="px-4 py-4 border-t border-[hsl(var(--border))]">
            <div className="flex gap-2">
              <Input
                placeholder="Type a message..."
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && !e.shiftKey && sendMessage()}
                className="flex-1"
              />
              <Button onClick={sendMessage} disabled={!input.trim()} size="icon" variant="gradient">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
