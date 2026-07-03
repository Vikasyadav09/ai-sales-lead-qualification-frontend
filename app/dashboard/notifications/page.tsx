"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlatformService } from "@/services/platform.service";
import type { Notification } from "@/types/platform";

export default function NotificationsPage() {
  const [items, setItems] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  const load = (showLoading = true) => {
    if (showLoading) setLoading(true);
    return PlatformService.getNotifications()
      .then((response) => setItems(response.items))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    PlatformService.getNotifications()
      .then((response) => setItems(response.items))
      .finally(() => setLoading(false));
  }, []);

  const markRead = async (id: string) => {
    await PlatformService.markNotificationRead(id);
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Notifications</h1>
      <Card>
        <CardHeader>
          <CardTitle>Inbox</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {loading ? <p className="text-sm text-muted-foreground">Loading notifications...</p> : null}
          {!loading && !items.length ? <p className="text-sm text-muted-foreground">No notifications yet.</p> : null}
          {items.map((item) => (
            <div key={item.id} className="flex items-start justify-between gap-4 rounded-md border p-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <p className="font-medium">{item.title}</p>
                  {!item.is_read ? <Badge variant="destructive">Unread</Badge> : <Badge variant="outline">Read</Badge>}
                </div>
                <p className="text-sm text-muted-foreground">{item.message}</p>
              </div>
              {!item.is_read ? (
                <Button size="sm" variant="outline" onClick={() => markRead(item.id)}>
                  <Check className="mr-2 h-4 w-4" />
                  Read
                </Button>
              ) : null}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
