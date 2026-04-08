"use client";
import { Code2, ChevronDown } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

export const LANGUAGES = [
  { id: "python", name: "Python" },
  { id: "javascript", name: "JavaScript" },
  { id: "typescript", name: "TypeScript" },
  { id: "java", name: "Java" },
  { id: "cpp", name: "C++" },
  { id: "go", name: "Go" },
  { id: "rust", name: "Rust" }
];

interface LanguageSelectorProps {
  selected: string;
  onSelect: (id: string) => void;
}

export function LanguageSelector({ selected, onSelect }: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  
  const selectedLang = LANGUAGES.find((l) => l.id === selected) || LANGUAGES[0];

  return (
    <div className="relative z-50 font-sans">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="glass-button-secondary w-44 justify-between font-mono text-sm"
      >
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-primary" />
          <span>{selectedLang.name}</span>
        </div>
        <ChevronDown className={clsx("w-4 h-4 transition-transform", isOpen && "rotate-180")} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full mt-2 w-full p-1 rounded-xl glass-panel shadow-2xl border border-white/10 flex flex-col gap-1 z-50 backdrop-blur-2xl bg-background/90"
          >
            {LANGUAGES.map((lang) => (
              <button
                key={lang.id}
                onClick={() => {
                  onSelect(lang.id);
                  setIsOpen(false);
                }}
                className={clsx(
                  "text-left px-3 py-2 text-sm rounded-lg transition-colors font-mono",
                  selected === lang.id ? "bg-primary/20 text-primary" : "hover:bg-white/5 text-foreground/80 hover:text-foreground"
                )}
              >
                {lang.name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
