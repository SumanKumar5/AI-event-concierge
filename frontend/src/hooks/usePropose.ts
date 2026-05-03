import { useState, useCallback } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createProposal, getProposal } from "../lib/api";
import type { Proposal } from "../types";

export function usePropose(onComplete?: () => void) {
  const queryClient = useQueryClient();
  const [currentProposal, setCurrentProposal] = useState<Proposal | null>(null);
  const [polling, setPolling] = useState(false);

  const pollProposal = useCallback(
    async (id: string) => {
      setPolling(true);
      const interval = setInterval(async () => {
        try {
          const proposal = await getProposal(id);
          if (proposal.status === "completed" || proposal.status === "failed") {
            setCurrentProposal(proposal);
            setPolling(false);
            clearInterval(interval);
            queryClient.invalidateQueries({ queryKey: ["history"] });
            onComplete?.();
          }
        } catch {
          setPolling(false);
          clearInterval(interval);
        }
      }, 2000);
    },
    [queryClient, onComplete],
  );

  const mutation = useMutation({
    mutationFn: createProposal,
    onSuccess: async (data) => {
      setCurrentProposal(data);
      await pollProposal(data.id);
    },
  });

  return {
    submit: mutation.mutate,
    isSubmitting: mutation.isPending,
    isPolling: polling,
    currentProposal,
    isLoading: mutation.isPending || polling,
    error: mutation.error,
  };
}
