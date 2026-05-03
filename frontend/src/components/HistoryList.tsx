import { useState } from "react";
import { motion } from "framer-motion";
import { History, ChevronLeft, ChevronRight } from "lucide-react";
import type { Proposal } from "../types";
import ProposalCard from "./ProposalCard";

interface Props {
  history: Proposal[];
  isLoading: boolean;
  latestId?: string;
  onRegenerate?: (input: string) => void;
}

const PAGE_SIZE = 5;

export default function HistoryList({
  history,
  isLoading,
  latestId,
  onRegenerate,
}: Props) {
  const [page, setPage] = useState(1);

  const completed = history.filter((p) => p.status === "completed");
  const totalPages = Math.ceil(completed.length / PAGE_SIZE);
  const paginated = completed.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  if (isLoading) {
    return (
      <div className="w-full space-y-4">
        {[1, 2].map((i) => (
          <div
            key={i}
            className="w-full h-40 rounded-2xl animate-pulse"
            style={{ background: "rgba(15,23,41,0.5)" }}
          />
        ))}
      </div>
    );
  }

  if (completed.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full flex flex-col items-center gap-3 py-16 text-center"
      >
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center mb-2"
          style={{
            background: "rgba(245,158,11,0.08)",
            border: "1px solid rgba(245,158,11,0.15)",
          }}
        >
          <History size={22} className="text-amber-400 opacity-60" />
        </div>
        <p className="font-display text-lg text-slate-400">No proposals yet</p>
        <p className="text-slate-600 text-sm font-sans">
          Describe your event above to get started
        </p>
      </motion.div>
    );
  }

  return (
    <div className="w-full space-y-4">
      {paginated.map((proposal, index) => (
        <motion.div
          key={proposal.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.08 }}
        >
          <ProposalCard
            proposal={proposal}
            isLatest={proposal.id === latestId}
            onRegenerate={onRegenerate}
          />
        </motion.div>
      ))}

      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-4">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="flex items-center gap-2 px-4 py-2 rounded-xl font-sans text-sm transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300"
            style={{
              background: "rgba(15,23,41,0.8)",
              border: "1px solid rgba(245,158,11,0.15)",
            }}
          >
            <ChevronLeft size={15} />
            Previous
          </button>

          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className="w-8 h-8 rounded-lg font-sans text-sm transition-all duration-200"
                style={{
                  background:
                    p === page
                      ? "linear-gradient(135deg, #f59e0b, #d97706)"
                      : "rgba(15,23,41,0.8)",
                  border:
                    p === page ? "none" : "1px solid rgba(245,158,11,0.15)",
                  color: p === page ? "black" : "#94a3b8",
                  fontWeight: p === page ? 600 : 400,
                }}
              >
                {p}
              </button>
            ))}
          </div>

          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="flex items-center gap-2 px-4 py-2 rounded-xl font-sans text-sm transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300"
            style={{
              background: "rgba(15,23,41,0.8)",
              border: "1px solid rgba(245,158,11,0.15)",
            }}
          >
            Next
            <ChevronRight size={15} />
          </button>
        </div>
      )}

      <p className="text-center text-slate-600 text-xs font-sans pt-1">
        Showing {(page - 1) * PAGE_SIZE + 1}–
        {Math.min(page * PAGE_SIZE, completed.length)} of {completed.length}{" "}
        proposals
      </p>
    </div>
  );
}
