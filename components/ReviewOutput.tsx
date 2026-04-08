"use client";
import { Copy, CheckCircle2, Bug, Zap, Shield, Sparkles, Lightbulb, Activity } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";

export interface ReviewData {
  bugs: string;
  performance: string;
  security: string;
  improvements: string;
  score: string;
  explanation: string;
  raw: string;
}

interface ReviewOutputProps {
  data: ReviewData | null;
}

export function ReviewOutput({ data }: ReviewOutputProps) {
  const [copied, setCopied] = useState(false);

  if (!data) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(data.raw);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getScoreColor = (scoreStr: string) => {
    const score = parseInt(scoreStr.split('/')[0]);
    if (isNaN(score)) return "text-primary";
    if (score >= 8) return "text-emerald-400";
    if (score >= 5) return "text-yellow-400";
    return "text-red-400";
  };

  const Section = ({ title, icon: Icon, content, delay }: { title: string, icon: any, content: string, delay: number }) => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="glass-panel p-6 rounded-xl space-y-3"
    >
      <div className="flex items-center gap-2 border-b border-white/10 pb-2">
        <Icon className="w-5 h-5 text-primary" />
        <h3 className="font-semibold text-lg tracking-wide">{title}</h3>
      </div>
      <div className="text-foreground/80 font-sans leading-relaxed whitespace-pre-wrap text-sm">
        {content || "No issues found."}
      </div>
    </motion.div>
  );

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-between glass-panel px-6 py-4 rounded-xl">
        <div className="flex items-center gap-3">
          <Activity className="w-6 h-6 text-primary" />
          <h2 className="text-xl font-bold">Code Review Analysis</h2>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-lg border border-white/10">
            <span className="text-sm text-foreground/60">Quality Score:</span>
            <span className={clsx("font-mono font-bold text-lg", getScoreColor(data.score))}>{data.score}</span>
          </div>
          <button 
            onClick={handleCopy}
            className="glass-button-secondary p-2 group"
            title="Copy raw review"
          >
            {copied ? <CheckCircle2 className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5 group-hover:text-primary transition-colors" />}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Section title="Bug Analysis" icon={Bug} content={data.bugs} delay={0.1} />
        <Section title="Security Vulnerabilities" icon={Shield} content={data.security} delay={0.2} />
        <Section title="Performance Issues" icon={Zap} content={data.performance} delay={0.3} />
        <Section title="Suggested Improvements" icon={Sparkles} content={data.improvements} delay={0.4} />
      </div>

      <Section title="Code Explanation" icon={Lightbulb} content={data.explanation} delay={0.5} />
    </div>
  );
}
