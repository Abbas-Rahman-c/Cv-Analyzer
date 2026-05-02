import { motion } from "motion/react";
import { CheckCircle2, ChevronRight, AlertCircle, Sparkles, Target, Briefcase, Star, Layout } from "lucide-react";
import type { CVAnalysis } from "../lib/gemini";
import confetti from "canvas-confetti";
import { useEffect } from "react";
import { cn } from "../lib/utils";

interface ResultsDisplayProps {
  data: CVAnalysis;
  onReset: () => void;
}

export function ResultsDisplay({ data, onReset }: ResultsDisplayProps) {
  useEffect(() => {
    if (data.score >= 80) {
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(() => {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);

        const particleCount = 50 * (timeLeft / duration);
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);
    }
  }, [data.score]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-8">
      {/* Header / Score */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row gap-8 items-center justify-between"
      >
        <div className="space-y-4 max-w-2xl text-center md:text-left">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-emerald/10 text-brand-emerald text-xs font-medium border border-brand-emerald/20 uppercase tracking-widest"
          >
            <Sparkles className="w-3 h-3" />
            Analysis Complete
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
            Your CV Insight Report
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed">
            {data.summary}
          </p>
        </div>

        <div className="flex-shrink-0 relative group">
          <div className="absolute -inset-4 bg-brand-emerald/20 blur-3xl group-hover:bg-brand-emerald/30 transition-all rounded-full" />
          <div className="relative w-48 h-48 rounded-full border-4 border-brand-emerald/20 flex flex-col items-center justify-center bg-[#0a0a0a]">
            <motion.span 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 100, delay: 0.4 }}
              className="text-6xl font-bold text-brand-emerald emerald-glow"
            >
              {data.score}
            </motion.span>
            <span className="text-slate-500 font-mono text-sm uppercase tracking-tighter">Score / 100</span>
          </div>
        </div>
      </motion.div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Main Columns */}
        <div className="md:col-span-8 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Strengths */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card p-6 border-l-4 border-l-brand-emerald"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-brand-emerald/10 text-brand-emerald">
                  <Star className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-lg text-white">Key Strengths</h3>
              </div>
              <ul className="space-y-3">
                {data.strengths.map((s, i) => (
                  <li key={i} className="flex gap-3 text-slate-300 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-brand-emerald flex-shrink-0 mt-0.5" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Improvements */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="glass-card p-6 border-l-4 border-l-blue-500"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-lg text-white">Strategic Advice</h3>
              </div>
              <ul className="space-y-3">
                {data.improvements.map((s, i) => (
                  <li key={i} className="flex gap-3 text-slate-300 text-sm">
                    <ChevronRight className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Job Roles */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-card p-8 group hover:bg-white/[0.05] transition-colors"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-lg text-white">Best Fit Roles</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {data.jobRoles.map((role, i) => (
                <div key={i} className="px-4 py-2 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-200 text-sm font-medium hover:border-purple-500/40 transition-colors">
                  {role}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Sidebar Column */}
        <div className="md:col-span-4 space-y-4">
          {/* Quick Stats */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="glass-card p-6"
          >
            <h4 className="text-xs uppercase tracking-widest text-slate-500 font-bold mb-6 flex items-center gap-2">
              <Layout className="w-4 h-4" />
              Metric Breakdown
            </h4>
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-400 font-medium">Professionalism</span>
                  <span className="text-brand-emerald">{data.professionalismScore}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${data.professionalismScore}%` }}
                    transition={{ delay: 1, duration: 1 }}
                    className="h-full bg-brand-emerald shadow-[0_0_10px_#10b981]"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-400 font-medium">Skills Alignment</span>
                  <span className="text-blue-400">{data.skillsMatch}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${data.skillsMatch}%` }}
                    transition={{ delay: 1.2, duration: 1 }}
                    className="h-full bg-blue-500"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Critical Warnings / Missing */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
            className={cn(
              "glass-card p-6 border-l-4",
              data.weaknesses.length > 0 ? "border-l-orange-500" : "border-l-slate-700"
            )}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-orange-500/10 text-orange-500">
                <AlertCircle className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-lg text-white">Attention Points</h3>
            </div>
            <ul className="space-y-3">
              {data.weaknesses.map((w, i) => (
                <li key={i} className="flex gap-3 text-slate-400 text-sm leading-relaxed">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 flex-shrink-0 mt-1.5" />
                  <span>{w}</span>
                </li>
              ))}
              {!data.contactInfoFound && (
                <li className="flex gap-3 text-red-400 text-sm font-medium animate-pulse">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>Missing Contact Information</span>
                </li>
              )}
            </ul>
          </motion.div>

          <button 
            onClick={onReset}
            className="w-full py-4 mt-4 rounded-2xl bg-white/[0.03] border border-white/10 text-slate-400 text-sm font-medium hover:bg-white/[0.08] hover:text-white transition-all active:scale-[0.98]"
          >
            Analyze Another CV
          </button>
        </div>
      </div>
    </div>
  );
}
