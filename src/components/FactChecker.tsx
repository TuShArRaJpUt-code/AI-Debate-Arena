'use client';

import React from 'react';
import { FactCheck } from '../lib/types';
import { ShieldCheck, AlertTriangle, ShieldX, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FactCheckerProps {
  factCheck: FactCheck | null;
}

export default function FactChecker({ factCheck }: FactCheckerProps) {
  if (!factCheck) return null;

  const isFact = factCheck.verdict === 'FACT';
  
  const getVerdictStyles = () => {
    switch (factCheck.verdict) {
      case 'FACT':
        return {
          bg: 'bg-emerald-950/30 border-emerald-500/30',
          text: 'text-emerald-400',
          icon: ShieldCheck,
          glow: 'glow-border-cyan',
        };
      case 'FALLACY':
        return {
          bg: 'bg-red-950/30 border-red-500/30',
          text: 'text-red-400',
          icon: ShieldX,
          glow: 'glow-border-purple',
        };
      case 'MISLEADING':
      case 'EXAGGERATION':
      default:
        return {
          bg: 'bg-amber-950/30 border-amber-500/30',
          text: 'text-amber-400',
          icon: AlertTriangle,
          glow: 'glow-border-purple',
        };
    }
  };

  const styles = getVerdictStyles();
  const Icon = styles.icon;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 15, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -15, scale: 0.98 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className={`w-full glass-panel border rounded-2xl p-4 sm:p-5 flex items-start gap-4 ${styles.bg} ${styles.glow}`}
      >
        <div className={`p-2 rounded-xl bg-black/40 border border-white/5 ${styles.text}`}>
          <Icon size={20} className="animate-pulse" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[10px] font-bold tracking-widest uppercase text-gray-400">
              AI Fact-Check Engine
            </span>
            <span className={`px-2 py-0.5 text-[10px] font-black rounded tracking-wide border bg-black/35 ${styles.text} border-current`}>
              {factCheck.verdict}
            </span>
          </div>

          <div className="mb-2">
            <span className="text-xs text-gray-400 block font-semibold mb-0.5">CLAIMED:</span>
            <p className="text-xs text-gray-200 italic border-l-2 border-white/10 pl-2 font-mono">
              "{factCheck.statement}"
            </p>
          </div>

          <div>
            <span className="text-xs text-gray-400 block font-semibold mb-0.5">VERDICT EVALUATION:</span>
            <p className="text-xs text-gray-300 font-sans tracking-wide leading-relaxed">
              {factCheck.explanation}
            </p>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
