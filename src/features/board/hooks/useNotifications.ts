import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNotificationStore } from "../../../stores/notificationStore";

type JsonPlaceholderPost = {
  id: number;
  title: string;
  body: string;
};

async function fetchNotifications(): Promise<JsonPlaceholderPost[]> {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5",
  );

  if (!response.ok) {
    throw new Error("Failed to fetch notifications");
  }

  return response.json();
}

export function useNotifications() {
  const addNotification = useNotificationStore(
    (state) => state.addNotification,
  );

  const query = useQuery({
    queryKey: ["notifications"],
    queryFn: fetchNotifications,
    refetchInterval: 30_000,
    refetchIntervalInBackground: false,
  });

  useEffect(() => {
    if (!query.data) {
      return;
    }

    query.data.forEach((post) => {
      addNotification({
        id: post.id,
        title: `Notification #${post.id}`,
        message: post.title,
        read: false,
        createdAt: new Date().toISOString(),
      });
    });
  }, [query.data, addNotification]);

  return query;
}