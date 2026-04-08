"use client";
import { useState, useEffect } from "react";
import { LanguageSelector, LANGUAGES } from "@/components/LanguageSelector";
import { CodeEditor } from "@/components/CodeEditor";
import { ReviewOutput, ReviewData } from "@/components/ReviewOutput";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import {
  ReviewHistory,
  HistoryItem,
  loadHistory,
  saveHistoryItem,
  deleteHistoryItem,
  clearHistory,
} from "@/components/ReviewHistory";
import { Play, Eraser } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const [language, setLanguage] = useState(LANGUAGES[0].id);
  const [code, setCode] = useState("");
  const [isReviewing, setIsReviewing] = useState(false);
  const [reviewData, setReviewData] = useState<ReviewData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Load history from localStorage on first render
  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  const handleReview = async () => {
    if (!code.trim()) {
      setError("Please enter some code to review.");
      return;
    }

    setIsReviewing(true);
    setError(null);
    setReviewData(null);

    try {
      const selectedLang = LANGUAGES.find((l) => l.id === language)?.name || language;
      const res = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, language: selectedLang }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to fetch review");
      }

      setReviewData(data);

      // ── Save to history ──────────────────────────────────────────────────
      const newItem: HistoryItem = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        code,
        language,
        languageName: selectedLang,
        reviewData: data,
        score: data.score,
        timestamp: Date.now(),
      };
      saveHistoryItem(newItem);
      setHistory(loadHistory());
      // ─────────────────────────────────────────────────────────────────────

      // Scroll to results smoothly
      setTimeout(() => {
        window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
      }, 100);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsReviewing(false);
    }
  };

  const handleClear = () => {
    setCode("");
    setReviewData(null);
    setError(null);
  };

  // Restore a past review into the editor + results panel
  const handleSelectHistory = (item: HistoryItem) => {
    setCode(item.code);
    setLanguage(item.language);
    setReviewData(item.reviewData);
    setError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteHistory = (id: string) => {
    deleteHistoryItem(id);
    setHistory(loadHistory());
  };

  const handleClearAllHistory = () => {
    clearHistory();
    setHistory([]);
  };

  const charCount = code.length;
  const lineCount = code.split("\n").length;

  return (
    <main className="max-w-6xl mx-auto px-4 py-12 w-full flex flex-col gap-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/10 pb-6"
      >
        <div>
          <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
  <span className="text-4xl">✨</span>
  <span style={{background: "linear-gradient(90deg, #FF8EAD, #4FD1C5)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"}}>
    CodeSense AI
  </span>
</h1>
          <p className="text-foreground/60 text-sm">
            Elevate your code quality with AI-powered insights.
          </p>
        </div>
      </motion.div>

      {error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-lg text-sm"
        >
          {error}
        </motion.div>
      )}

      {/* Editor Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col gap-4"
      >
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 z-20">
          <LanguageSelector selected={language} onSelect={setLanguage} />

          <div className="flex gap-3 w-full sm:w-auto">
            <button onClick={handleClear} className="glass-button-secondary flex-1 sm:flex-none">
              <Eraser className="w-4 h-4" /> Clear
            </button>
            <button
              onClick={handleReview}
              disabled={isReviewing || !code.trim()}
              className="glass-button flex-1 sm:flex-none py-2.5 px-6"
            >
              {isReviewing ? (
                "Reviewing..."
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" /> Review My Code
                </>
              )}
            </button>
          </div>
        </div>

        <div className="relative group">
          <CodeEditor language={language} code={code} onChange={(v) => setCode(v || "")} />
          <div className="absolute bottom-4 right-6 text-xs font-mono text-white/30 group-hover:text-white/60 transition-colors pointer-events-none">
            {lineCount} lines • {charCount} chars
          </div>
        </div>
      </motion.div>

      {/* Results Section */}
      {isReviewing && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8">
          <LoadingSpinner />
        </motion.div>
      )}

      {reviewData && !isReviewing && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4"
        >
          <ReviewOutput data={reviewData} />
        </motion.div>
      )}

      {/* ── Review History ────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="border-t border-white/10 pt-8"
      >
        <ReviewHistory
          items={history}
          onSelect={handleSelectHistory}
          onDelete={handleDeleteHistory}
          onClearAll={handleClearAllHistory}
        />
      </motion.div>
    </main>
  );
}
