import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5"
      style={{
        background: "rgba(3,7,18,0.8)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(245,158,11,0.1)",
      }}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center"
          style={{ background: "linear-gradient(135deg, #d97706, #f59e0b)" }}
        >
          <span className="text-black font-bold text-sm">C</span>
        </div>
        <span className="font-display text-lg font-semibold tracking-wide text-white">
          Concierge<span className="text-amber-400">AI</span>
        </span>
      </div>
      <div className="flex items-center gap-2 text-xs text-slate-400 font-sans">
        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        Powered by NVIDIA NIM
      </div>
    </motion.nav>
  );
}
