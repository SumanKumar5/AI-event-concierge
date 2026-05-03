import { useQuery } from "@tanstack/react-query";
import { getHistory } from "../lib/api";

export function useHistory() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["history"],
    queryFn: getHistory,
    refetchInterval: 10000,
    staleTime: 0,
  });

  return {
    history: data ?? [],
    isLoading,
    error,
  };
}
