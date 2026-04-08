"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Trash, Clock, Code2, History, ChevronRight } from "lucide-react";
import clsx from "clsx";
import { ReviewData } from "./ReviewOutput";

export interface HistoryItem {
  id: string;
  code: string;
  language: string;       // language id
  languageName: string;   // human-readable name
  reviewData: ReviewData;
  score: string;
  timestamp: number;
}

const STORAGE_KEY = "ai_code_reviewer_history";

// ─── Persistence helpers ────────────────────────────────────────────────────

export function loadHistory(): HistoryItem[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveHistoryItem(item: HistoryItem) {
  const current = loadHistory();
  // Prepend newest first, cap at 50 entries
  const updated = [item, ...current].slice(0, 50);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

export function deleteHistoryItem(id: string) {
  const updated = loadHistory().filter((h) => h.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

export function clearHistory() {
  localStorage.removeItem(STORAGE_KEY);
}

// ─── Score colour helper ────────────────────────────────────────────────────

function scoreColor(scoreStr: string) {
  const n = parseInt(scoreStr.split("/")[0]);
  if (isNaN(n)) return "text-emerald-400 bg-emerald-400/10 border-emerald-400/20";
  if (n >= 8) return "text-emerald-400 bg-emerald-400/10 border-emerald-400/20";
  if (n >= 5) return "text-yellow-400 bg-yellow-400/10 border-yellow-400/20";
  return "text-red-400 bg-red-400/10 border-red-400/20";
}

function formatDate(ts: number) {
  const d = new Date(ts);
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })
    + " · "
    + d.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
}

// ─── Component ──────────────────────────────────────────────────────────────

interface Props {
  items: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

export function ReviewHistory({ items, onSelect, onDelete, onClearAll }: Props) {
  const [confirmClear, setConfirmClear] = useState(false);

  const handleClearAll = () => {
    if (confirmClear) {
      onClearAll();
      setConfirmClear(false);
    } else {
      setConfirmClear(true);
      setTimeout(() => setConfirmClear(false), 3000);
    }
  };

  return (
    <section className="flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-emerald-400" />
          <h2 className="text-lg font-semibold text-foreground">Review History</h2>
          {items.length > 0 && (
            <span className="text-xs font-mono bg-emerald-400/10 text-emerald-400 border border-emerald-400/20 px-2 py-0.5 rounded-full">
              {items.length}
            </span>
          )}
        </div>

        {items.length > 0 && (
          <button
            onClick={handleClearAll}
            className={clsx(
              "flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-all duration-200",
              confirmClear
                ? "bg-red-500/20 border-red-500/40 text-red-400 hover:bg-red-500/30"
                : "bg-white/5 border-white/10 text-foreground/50 hover:text-red-400 hover:border-red-400/30 hover:bg-red-400/5"
            )}
          >
            <Trash className="w-3.5 h-3.5" />
            {confirmClear ? "Confirm clear all?" : "Clear All"}
          </button>
        )}
      </div>

      {/* Empty state */}
      {items.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-panel rounded-xl px-6 py-12 flex flex-col items-center gap-3 text-center"
        >
          <History className="w-10 h-10 text-white/10" />
          <p className="text-foreground/40 text-sm leading-relaxed max-w-xs">
            No reviews yet. Start reviewing your code to build your history!
          </p>
        </motion.div>
      )}

      {/* List */}
      <AnimatePresence initial={false}>
        {items.map((item) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40, scale: 0.95, transition: { duration: 0.2 } }}
            transition={{ duration: 0.25 }}
            className="glass-panel rounded-xl px-5 py-4 flex items-center gap-4 group hover:border-emerald-400/20 hover:bg-white/[0.04] transition-all duration-200 cursor-pointer"
            onClick={() => onSelect(item)}
          >
            {/* Language icon */}
            <div className="shrink-0 w-9 h-9 rounded-lg bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center">
              <Code2 className="w-4 h-4 text-emerald-400" />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-medium text-foreground truncate">
                  {item.languageName}
                </span>
                <span
                  className={clsx(
                    "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border",
                    scoreColor(item.score)
                  )}
                >
                  {item.score}
                </span>
              </div>
              <div className="flex items-center gap-1 mt-0.5 text-xs text-foreground/40">
                <Clock className="w-3 h-3" />
                {formatDate(item.timestamp)}
              </div>
              <p className="text-xs text-foreground/30 font-mono mt-1 truncate">
                {item.code.slice(0, 80).replace(/\s+/g, " ")}
                {item.code.length > 80 ? "…" : ""}
              </p>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 shrink-0">
              <ChevronRight className="w-4 h-4 text-foreground/20 group-hover:text-emerald-400 transition-colors" />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(item.id);
                }}
                className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-foreground/40 hover:text-red-400 hover:bg-red-400/10 transition-all duration-200"
                title="Delete this review"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </section>
  );
}
