"use client";

import { useState } from "react";
import { MessageSquare, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/store/auth-store";
import { PlatformService } from "@/services/platform.service";
import type { WidgetMessage, WidgetSession } from "@/types/platform";

export default function WidgetPage() {
  const user = useAuthStore((state) => state.user);
  const [session, setSession] = useState<WidgetSession | null>(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<WidgetMessage[]>([]);

  const start = async () => {
    if (!user?.organization_id) return;
    setSession(await PlatformService.createWidgetSession(user.organization_id));
  };

  const send = async () => {
    if (!session || !message.trim()) return;
    const response = await PlatformService.sendWidgetMessage(session.id, message);
    setMessages((current) => [...current, response.user_message, response.bot_message]);
    setMessage("");
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Chat Widget</h1>
      <Card>
        <CardHeader>
          <CardTitle>Embeddable Widget Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="ml-auto flex h-[520px] max-w-sm flex-col rounded-md border bg-background shadow-sm">
            <div className="flex items-center gap-2 border-b p-4">
              <MessageSquare className="h-5 w-5 text-primary" />
              <p className="font-medium">Sales Assistant</p>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {!session ? (
                <Button onClick={start}>Start Session</Button>
              ) : messages.length ? (
                messages.map((item) => (
                  <div key={item.id} className={item.sender === "visitor" ? "text-right" : "text-left"}>
                    <span className="inline-block max-w-[80%] rounded-md bg-muted px-3 py-2 text-sm">
                      {item.message}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">Session ready.</p>
              )}
            </div>
            <div className="flex gap-2 border-t p-3">
              <Input value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Type a message" />
              <Button size="icon" onClick={send} disabled={!session}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
