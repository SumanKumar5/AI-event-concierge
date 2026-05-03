import { motion } from "framer-motion";

export default function LoadingState() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="w-full max-w-2xl mx-auto rounded-2xl p-8 flex flex-col items-center gap-6"
      style={{
        background: "rgba(15,23,41,0.8)",
        border: "1px solid rgba(245,158,11,0.2)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div className="relative w-16 h-16">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-full"
          style={{
            border: "2px solid transparent",
            borderTopColor: "#f59e0b",
            borderRightColor: "#d97706",
          }}
        />
        <div
          className="absolute inset-2 rounded-full"
          style={{ background: "rgba(217,119,6,0.1)" }}
        />
      </div>
      <div className="text-center">
        <p className="font-display text-xl text-white mb-2">
          Planning your event...
        </p>
        <p className="text-slate-400 text-sm font-sans">
          Our AI concierge is crafting the perfect venue proposal
        </p>
      </div>
      <div className="flex gap-2">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
            className="w-2 h-2 rounded-full bg-amber-400"
          />
        ))}
      </div>
    </motion.div>
  );
}
