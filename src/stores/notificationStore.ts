import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Notification = {
  id: number;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
};

type NotificationState = {
  notifications: Notification[];
  addNotification: (notification: Notification) => void;
  markAsRead: (id: number) => void;
  markAllAsRead: () => void;
};

export const useNotificationStore = create<NotificationState>()(
  persist(
    (set) => ({
      notifications: [],

      addNotification: (notification) =>
        set((state) => {
          if (
            state.notifications.some(
              (item) => item.id === notification.id,
            )
          ) {
            return state;
          }

          return {
            notifications: [
              notification,
              ...state.notifications,
            ].slice(0, 20),
          };
        }),

      markAsRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map(
            (notification) =>
              notification.id === id
                ? { ...notification, read: true }
                : notification,
          ),
        })),

      markAllAsRead: () =>
        set((state) => ({
          notifications: state.notifications.map(
            (notification) => ({
              ...notification,
              read: true,
            }),
          ),
        })),
    }),
    {
      name: "sprintdesk_notifications",
    },
  ),
);