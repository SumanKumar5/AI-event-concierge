import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { cn } from "../lib/utils";

interface Props {
  onSubmit: (input: string) => void;
  isLoading: boolean;
  value: string;
  onChange: (val: string) => void;
}

export default function SearchBar({
  onSubmit,
  isLoading,
  value,
  onChange,
}: Props) {
  const handleSubmit = () => {
    if (!value.trim() || isLoading) return;
    onSubmit(value.trim());
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.3 }}
      className="w-full max-w-3xl mx-auto"
    >
      <div
        className="relative rounded-2xl p-1"
        style={{
          background:
            "linear-gradient(135deg, rgba(245,158,11,0.3), rgba(217,119,6,0.1), rgba(245,158,11,0.2))",
          padding: "1px",
        }}
      >
        <div
          className="rounded-2xl overflow-hidden"
          style={{
            background: "rgba(10,15,30,0.95)",
            backdropFilter: "blur(20px)",
          }}
        >
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSubmit();
              }
            }}
            placeholder="Describe your event... e.g. A 10-person leadership retreat in the mountains for 3 days with a $4k budget"
            rows={3}
            className="w-full bg-transparent text-white placeholder-slate-500 font-sans text-base px-6 pt-5 pb-3 resize-none outline-none"
          />
          <div className="flex items-center justify-between px-6 pb-4">
            <p className="text-xs text-slate-600">
              Press Enter to submit · Shift+Enter for new line
            </p>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleSubmit}
              disabled={isLoading || !value.trim()}
              className={cn(
                "flex items-center gap-2 px-5 py-2.5 rounded-xl font-sans text-sm font-medium transition-all duration-200",
                isLoading || !value.trim()
                  ? "bg-slate-800 text-slate-500 cursor-not-allowed"
                  : "text-black cursor-pointer",
              )}
              style={
                isLoading || !value.trim()
                  ? {}
                  : { background: "linear-gradient(135deg, #f59e0b, #d97706)" }
              }
            >
              <Sparkles size={14} />
              {isLoading ? "Planning..." : "Plan My Event"}
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
