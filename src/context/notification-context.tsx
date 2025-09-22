"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { realTimeRideStatusNotifications } from "@/ai/flows/real-time-ride-status-notifications";
import type { Ride } from "@/lib/types";

export interface Notification {
  id: string;
  message: string;
  read: boolean;
  timestamp: Date;
}

interface NotificationContextType {
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, "id" | "read" | "timestamp">) => void;
  markAsRead: (id: string) => void;
  unreadCount: number;
  triggerRideUpdateNotification: (ride: Ride, status: string) => Promise<void>;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const addNotification = useCallback((notification: Omit<Notification, "id" | "read" | "timestamp">) => {
    const newNotification: Notification = {
      ...notification,
      id: `notif-${Date.now()}-${Math.random()}`,
      read: false,
      timestamp: new Date(),
    };
    setNotifications((prev) => [newNotification, ...prev]);
  }, []);

  const triggerRideUpdateNotification = useCallback(async (ride: Ride, status: string) => {
    try {
      const result = await realTimeRideStatusNotifications({
        rideStatus: status,
        userId: 'current-user', // In a real app, this would be the actual user ID
        bookingConfirmation: `Ride from ${ride.origin} to ${ride.destination}`,
      });
      if (result.notificationMessage) {
        addNotification({ message: result.notificationMessage });
      }
    } catch (error) {
      console.error("Failed to get notification:", error);
      addNotification({ message: "Error: Could not retrieve ride update." });
    }
  }, [addNotification]);
  
  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <NotificationContext.Provider value={{ notifications, addNotification, markAsRead, unreadCount, triggerRideUpdateNotification }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error("useNotification must be used within a NotificationProvider");
  }
  return context;
};
