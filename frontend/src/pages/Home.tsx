import { motion } from "framer-motion";
import { useState } from "react";
import { usePropose } from "../hooks/usePropose";
import { useHistory } from "../hooks/useHistory";
import SearchBar from "../components/SearchBar";
import LoadingState from "../components/LoadingState";
import HistoryList from "../components/HistoryList";
import { AnimatePresence } from "framer-motion";

export default function Home() {
  const [searchValue, setSearchValue] = useState("");
  const { submit, isLoading, currentProposal } = usePropose(() =>
    setSearchValue(""),
  );
  const { history, isLoading: historyLoading } = useHistory();

  return (
    <div className="min-h-screen w-full relative overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{
            background: "radial-gradient(circle, #d97706, transparent)",
          }}
        />
        <div
          className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full opacity-8 blur-3xl"
          style={{
            background: "radial-gradient(circle, #b45309, transparent)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-sans font-medium tracking-widest uppercase text-amber-400"
            style={{
              background: "rgba(245,158,11,0.08)",
              border: "1px solid rgba(245,158,11,0.2)",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            AI-Powered Event Planning
          </motion.div>

          <h1 className="font-display text-6xl font-bold text-white mb-4 leading-tight">
            Your Personal
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #f59e0b, #d97706)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Event Concierge
            </span>
          </h1>
          <p className="text-slate-400 text-lg font-sans max-w-xl mx-auto leading-relaxed">
            Describe your corporate event in plain English and receive a
            tailored venue proposal crafted by AI — instantly.
          </p>
        </motion.div>

        <div className="mb-12">
          <SearchBar
            onSubmit={(input) => submit({ user_input: input })}
            isLoading={isLoading}
            value={searchValue}
            onChange={setSearchValue}
          />
        </div>

        <AnimatePresence>
          {isLoading && (
            <motion.div className="mb-10" key="loading">
              <LoadingState />
            </motion.div>
          )}
        </AnimatePresence>

        {history.length > 0 || historyLoading ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="h-px flex-1"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(245,158,11,0.3))",
                }}
              />
              <span className="text-slate-500 text-xs font-sans tracking-widest uppercase">
                Proposal History
              </span>
              <div
                className="h-px flex-1"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(245,158,11,0.3), transparent)",
                }}
              />
            </div>
            <HistoryList
              history={history}
              isLoading={historyLoading}
              latestId={currentProposal?.id}
              onRegenerate={(input) => {
                setSearchValue(input);
                submit({ user_input: input });
              }}
            />
          </motion.div>
        ) : null}
      </div>

      <footer
        className="relative z-10 text-center py-8 mt-4"
        style={{ borderTop: "1px solid rgba(245,158,11,0.08)" }}
      >
        <p className="text-slate-600 text-xs font-sans">
          Built with <span className="text-amber-500">NVIDIA NIM</span> ·
          FastAPI · PostgreSQL · React
        </p>
      </footer>
    </div>
  );
}
