import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";
import {
  MapPin,
  Lightbulb,
  ChevronDown,
  Bookmark,
  Copy,
  Share2,
  RefreshCw,
  Trash2,
  Star,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import type { Proposal } from "../types";
import { formatDate } from "../lib/utils";
import { deleteProposal, toggleSave, rateProposal } from "../lib/api";
import { useQueryClient, useMutation } from "@tanstack/react-query";

interface Props {
  proposal: Proposal;
  isLatest?: boolean;
  onRegenerate?: (input: string) => void;
}

interface Toast {
  message: string;
  type: "success" | "info" | "warning";
  icon?: string;
}

export default function ProposalCard({
  proposal,
  isLatest = false,
  onRegenerate,
}: Props) {
  const [expanded, setExpanded] = useState(isLatest);
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);
  const queryClient = useQueryClient();

  const showToast = (message: string, type: Toast["type"] = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2500);
  };

  const deleteMutation = useMutation({
    mutationFn: () => deleteProposal(proposal.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["history"] });
      showToast("Proposal removed from history", "warning");
    },
  });

  const saveMutation = useMutation({
    mutationFn: () => toggleSave(proposal.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["history"] });
      showToast(
        proposal.is_saved
          ? "Removed from saved proposals"
          : "Added to your saved proposals ✦",
        "success",
      );
    },
  });

  const rateMutation = useMutation({
    mutationFn: (rating: number) => rateProposal(proposal.id, rating),
    onSuccess: (_, rating) => {
      queryClient.invalidateQueries({ queryKey: ["history"] });
      const labels = [
        "",
        "Poor fit",
        "Below average",
        "Decent option",
        "Great choice",
        "Perfect venue!",
      ];
      showToast(`Rated ${rating}/5 — ${labels[rating]}`, "success");
    },
  });

  const handleCopy = () => {
    const text = `Venue: ${proposal.venue_name}\nLocation: ${proposal.location}\nEstimated Cost: ${proposal.estimated_cost}\nWhy it fits: ${proposal.why_it_fits}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    showToast("Proposal details copied to clipboard", "success");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    const text = `Subject: Venue Proposal — ${proposal.venue_name}\n\nHi,\n\nPlease find below our AI-generated venue proposal:\n\nVenue: ${proposal.venue_name}\nLocation: ${proposal.location}\nEstimated Cost: ${proposal.estimated_cost}\n\nWhy it fits:\n${proposal.why_it_fits}\n\nBest regards`;
    navigator.clipboard.writeText(text);
    setShared(true);
    showToast("Email draft copied — ready to paste", "info");
    setTimeout(() => setShared(false), 2000);
  };

  if (proposal.status === "failed") return null;

  const toastColors = {
    success: {
      bg: "rgba(16,185,129,0.12)",
      border: "rgba(16,185,129,0.3)",
      text: "#34d399",
    },
    info: {
      bg: "rgba(59,130,246,0.12)",
      border: "rgba(59,130,246,0.3)",
      text: "#60a5fa",
    },
    warning: {
      bg: "rgba(239,68,68,0.12)",
      border: "rgba(239,68,68,0.3)",
      text: "#f87171",
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="w-full rounded-2xl overflow-hidden"
      style={{
        background: isLatest ? "rgba(15,23,41,0.95)" : "rgba(10,15,30,0.7)",
        border: isLatest
          ? "1px solid rgba(245,158,11,0.35)"
          : "1px solid rgba(245,158,11,0.1)",
        backdropFilter: "blur(12px)",
      }}
    >
      {isLatest && (
        <div
          className="px-6 py-2 flex items-center gap-2"
          style={{
            background:
              "linear-gradient(90deg, rgba(245,158,11,0.15), transparent)",
            borderBottom: "1px solid rgba(245,158,11,0.15)",
          }}
        >
          <motion.div
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-amber-400"
          />
          <span className="text-amber-400 text-xs font-sans font-medium tracking-widest uppercase">
            Latest Proposal
          </span>
        </div>
      )}

      {createPortal(
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.2 }}
              className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-sans whitespace-nowrap"
              style={{
                background: toastColors[toast.type].bg,
                border: `1px solid ${toastColors[toast.type].border}`,
                color: toastColors[toast.type].text,
                backdropFilter: "blur(12px)",
              }}
            >
              {toast.type === "warning" ? (
                <AlertCircle size={13} />
              ) : (
                <CheckCircle size={13} />
              )}
              {toast.message}
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}

      <div className="p-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-display text-2xl text-white font-semibold">
                {proposal.venue_name}
              </h3>
              {proposal.is_saved && (
                <span
                  className="text-xs px-2 py-0.5 rounded-full font-sans"
                  style={{
                    background: "rgba(245,158,11,0.15)",
                    color: "#f59e0b",
                    border: "1px solid rgba(245,158,11,0.3)",
                  }}
                >
                  Saved
                </span>
              )}
            </div>
            <div className="flex items-center gap-1.5 text-amber-400 text-sm">
              <MapPin size={13} />
              <span className="font-sans">{proposal.location}</span>
            </div>
          </div>
          <div className="text-right shrink-0">
            <div className="text-emerald-400 font-sans font-semibold text-lg">
              {proposal.estimated_cost}
            </div>
            <span className="text-slate-500 text-xs">estimated cost</span>
          </div>
        </div>

        <div className="flex items-center gap-1 mb-4">
          {[1, 2, 3, 4, 5].map((star) => (
            <motion.button
              key={star}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => rateMutation.mutate(star)}
              className="transition-colors duration-150"
            >
              <Star
                size={15}
                className={
                  star <= (proposal.rating ?? 0)
                    ? "text-amber-400 fill-amber-400"
                    : "text-slate-600"
                }
              />
            </motion.button>
          ))}
          {(proposal.rating ?? 0) > 0 && (
            <span className="text-slate-500 text-xs ml-1 font-sans">
              {proposal.rating}/5
            </span>
          )}
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div
                className="rounded-xl p-4 mb-4"
                style={{
                  background: "rgba(245,158,11,0.05)",
                  border: "1px solid rgba(245,158,11,0.1)",
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Lightbulb size={13} className="text-amber-400" />
                  <span className="text-amber-400 text-xs font-sans font-medium tracking-wider uppercase">
                    Why it fits
                  </span>
                </div>
                <p className="text-slate-300 text-sm font-sans leading-relaxed">
                  {proposal.why_it_fits}
                </p>
              </div>
              <div className="text-slate-600 text-xs font-sans italic mb-4 break-words">
                "{proposal.user_input}"
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center justify-between">
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1.5 text-slate-400 text-xs font-sans hover:text-amber-400 transition-colors"
          >
            <motion.div
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown size={14} />
            </motion.div>
            {expanded ? "Collapse" : "Show details"}
          </button>

          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.15 }}
                className="flex items-center gap-1"
              >
                <ActionButton
                  onClick={() => saveMutation.mutate()}
                  title={proposal.is_saved ? "Unsave" : "Save"}
                >
                  <Bookmark
                    size={13}
                    className={
                      proposal.is_saved ? "fill-amber-400 text-amber-400" : ""
                    }
                  />
                </ActionButton>
                <ActionButton
                  onClick={handleCopy}
                  title={copied ? "Copied!" : "Copy"}
                >
                  <Copy
                    size={13}
                    className={copied ? "text-emerald-400" : ""}
                  />
                </ActionButton>
                <ActionButton
                  onClick={handleShare}
                  title={shared ? "Copied!" : "Share as email"}
                >
                  <Share2
                    size={13}
                    className={shared ? "text-emerald-400" : ""}
                  />
                </ActionButton>
                {onRegenerate && (
                  <ActionButton
                    onClick={() => {
                      showToast("Finding a fresh venue suggestion...", "info");
                      onRegenerate(proposal.user_input);
                    }}
                    title="Regenerate"
                  >
                    <RefreshCw size={13} />
                  </ActionButton>
                )}
                <ActionButton
                  onClick={() => setConfirmDelete(true)}
                  title="Delete"
                  danger
                >
                  <Trash2 size={13} />
                </ActionButton>
              </motion.div>
            )}
          </AnimatePresence>

          <span className="text-slate-600 text-xs font-sans shrink-0">
            {formatDate(proposal.created_at)}
          </span>
        </div>
      </div>

      {createPortal(
        <AnimatePresence>
          {confirmDelete && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed top-0 left-0 w-screen h-screen flex items-center justify-center z-50"
              style={{
                background: "rgba(3,7,18,0.75)",
                backdropFilter: "blur(8px)",
              }}
              onClick={() => setConfirmDelete(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col items-center gap-4 p-6 rounded-2xl"
                onClick={(e) => e.stopPropagation()}
                style={{
                  background: "rgba(15,23,41,0.95)",
                  border: "1px solid rgba(239,68,68,0.25)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(239,68,68,0.1)" }}
                >
                  <Trash2 size={18} className="text-red-400" />
                </div>
                <div className="text-center">
                  <p className="font-display text-white text-lg mb-1">
                    Remove this proposal?
                  </p>
                  <p className="text-slate-400 text-xs font-sans">
                    This will permanently delete it from your history.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setConfirmDelete(false)}
                    className="px-4 py-2 rounded-xl text-sm font-sans text-slate-300"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                  >
                    Keep it
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      deleteMutation.mutate();
                      setConfirmDelete(false);
                    }}
                    className="px-4 py-2 rounded-xl text-sm font-sans text-white"
                    style={{
                      background: "linear-gradient(135deg, #ef4444, #dc2626)",
                    }}
                  >
                    Yes, remove it
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </motion.div>
  );
}

function ActionButton({
  onClick,
  title,
  children,
  danger = false,
}: {
  onClick: () => void;
  title: string;
  children: React.ReactNode;
  danger?: boolean;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      title={title}
      className={`p-1.5 rounded-lg transition-colors duration-150 ${
        danger
          ? "text-red-500 hover:bg-red-500/10"
          : "text-slate-400 hover:text-amber-400 hover:bg-amber-400/10"
      }`}
    >
      {children}
    </motion.button>
  );
}
