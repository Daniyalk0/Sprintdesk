import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { getTasks } from "../../../services/taskService";
import { useBoardStore } from "../stores/boardStore";

export function useTasks() {
  const query = useQuery({
    queryKey: ["tasks"],
    queryFn: getTasks,
  });

  const initialize = useBoardStore((state) => state.initialize);

  useEffect(() => {
    if (query.data) {
      initialize(query.data);
    }
  }, [query.data, initialize]);

  return query;
}