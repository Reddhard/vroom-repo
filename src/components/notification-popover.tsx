"use client";

import { Bell, Check } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useNotification } from "@/context/notification-context";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { VroomVroomLogo } from "./icons";

export function NotificationPopover() {
  const { notifications, unreadCount, markAsRead } = useNotification();

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
              {unreadCount}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0 md:w-96">
        <Card className="border-none shadow-none">
            <CardHeader className="flex flex-row items-center justify-between border-b p-4">
                <CardTitle className="text-lg font-headline">Notifications</CardTitle>
                {unreadCount > 0 && (
                    <Button variant="ghost" size="sm" onClick={() => notifications.forEach(n => !n.read && markAsRead(n.id))}>
                        <Check className="mr-2 h-4 w-4"/> Mark all as read
                    </Button>
                )}
            </CardHeader>
            <CardContent className="max-h-96 overflow-y-auto p-0">
                {notifications.length === 0 ? (
                    <div className="p-8 text-center text-muted-foreground">
                        <p>You have no new notifications.</p>
                    </div>
                ) : (
                    <div className="flex flex-col">
                        {notifications.map((notification) => (
                            <div
                                key={notification.id}
                                className={cn(
                                "flex items-start gap-4 p-4 border-b transition-colors hover:bg-muted/50",
                                !notification.read && "bg-primary/10"
                                )}
                                onClick={() => !notification.read && markAsRead(notification.id)}
                            >
                                <div className="mt-1 flex-shrink-0">
                                    <VroomVroomLogo className="h-6 w-6 text-primary"/>
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm">{notification.message}</p>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        {formatDistanceToNow(notification.timestamp, { addSuffix: true })}
                                    </p>
                                </div>
                                {!notification.read && (
                                    <div className="mt-1 h-2 w-2 rounded-full bg-primary self-center" />
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
      </PopoverContent>
    </Popover>
  );
}
