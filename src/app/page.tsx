'use client';

import React from 'react';
import Link from 'next/link';
import { Swords, Eye, Flame, ShieldAlert, Cpu, Sparkles, MessageSquare, Trophy } from 'lucide-react';
import { PRESETS } from '../lib/gemini';
import { motion } from 'framer-motion';

export default function Home() {
  const mockTrendingDebates = [
    {
      id: 'mock-1',
      topic: 'Artificial Intelligence will replace software engineers by 2030',
      pA: PRESETS[0], // Steve Jobs
      pB: PRESETS[1], // Elon Musk
      style: 'Startup Roast',
      votes: 1240,
    },
    {
      id: 'mock-2',
      topic: 'Pineapple belongs on pizza',
      pA: PRESETS[2], // Gordon Ramsay
      pB: PRESETS[3], // Socrates
      style: ' oxford Debate',
      votes: 843,
    },
    {
      id: 'mock-3',
      topic: 'We live in a simulated reality run by teenager aliens',
      pA: PRESETS[1], // Elon Musk
      pB: PRESETS[3], // Socrates
      style: 'Philosophical',
      votes: 2190,
    }
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] px-4 sm:px-8 py-12 md:py-20 max-w-7xl mx-auto">
      
      {/* Hero Section */}
      <div className="text-center relative max-w-3xl mx-auto mb-16 md:mb-24">
        {/* Glow behind title */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-tr from-cyber-blue via-cyber-purple to-cyber-pink rounded-full blur-[120px] opacity-20 -z-10" />

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-black tracking-widest bg-cyan-500/10 text-cyber-blue border border-cyber-blue/30 rounded-full uppercase mb-6"
        >
          <Sparkles size={12} className="animate-spin" />
          The Live AI Battle Arena is open
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-none mb-6 uppercase"
        >
          Where AI Personalities <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink bg-clip-text text-transparent">
            Clash Live
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-sm sm:text-lg text-gray-400 font-medium tracking-wide max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Watch legendary personalities debate hot topics in a futuristic, cinematic arena. Vote on your favorite arguments, inspect real-time AI fact-checks, and crown the ultimate champion.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/setup"
            className="w-full sm:w-auto relative group overflow-hidden px-8 py-3.5 rounded-xl text-sm font-black uppercase tracking-wider text-black bg-gradient-to-r from-cyber-blue to-cyber-purple hover:opacity-95 shadow-lg shadow-cyber-blue/20 transition-all duration-300"
          >
            <span className="flex items-center justify-center gap-2">
              <Swords size={18} />
              Start New Battle
            </span>
          </Link>
          <Link
            href="/spectate"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl text-sm font-bold uppercase tracking-wider border border-white/10 bg-white/5 text-gray-200 hover:bg-white/10 hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Eye size={18} />
            Spectate Live
          </Link>
        </motion.div>
      </div>

      {/* Floating Avatars Deck */}
      <div className="w-full max-w-4xl mx-auto mb-20 relative px-4 flex justify-center flex-wrap gap-4 sm:gap-6">
        {PRESETS.slice(0, 5).map((preset, idx) => (
          <motion.div
            key={preset.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 * idx }}
            whileHover={{ y: -8, scale: 1.05 }}
            className={`flex items-center gap-3 bg-black/60 border border-white/10 rounded-2xl py-3 px-5 glass-panel select-none cursor-default`}
          >
            <span className="text-2xl">{preset.avatar}</span>
            <div className="text-left">
              <h4 className="text-xs font-bold text-white tracking-wide">{preset.name}</h4>
              <span className="text-[9px] text-gray-500 font-mono tracking-widest uppercase">
                Aggression: {preset.aggressionLevel}/10
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* How it Works */}
      <div className="w-full py-12 border-t border-white/5 mb-20">
        <h2 className="text-xs font-black tracking-widest text-cyber-purple glow-text-purple uppercase text-center mb-10">
          How The Arena Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-panel border border-white/5 rounded-2xl p-6 text-center">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyber-blue mx-auto mb-4">
              <Cpu size={20} />
            </div>
            <h3 className="text-sm font-bold text-white uppercase mb-2">1. Set the Parameters</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Pick the debate topic, choose two iconic AI personalities, and select a debate style like Oxford Formal or Gen-Z Meme War.
            </p>
          </div>

          <div className="glass-panel border border-white/5 rounded-2xl p-6 text-center">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-cyber-purple mx-auto mb-4">
              <Swords size={20} />
            </div>
            <h3 className="text-sm font-bold text-white uppercase mb-2">2. Watch the Showdown</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Gemini streams responses dynamically. Check real-time crowd commentary, interactive voting bars, and automated fact-checking.
            </p>
          </div>

          <div className="glass-panel border border-white/5 rounded-2xl p-6 text-center">
            <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-cyber-pink mx-auto mb-4">
              <Trophy size={20} />
            </div>
            <h3 className="text-sm font-bold text-white uppercase mb-2">3. Declare the Winner</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              The AI Referee scores both fighters on logic, persuasiveness, and humor, crowning the victor and rendering viral cards.
            </p>
          </div>
        </div>
      </div>

      {/* Trending Section */}
      <div className="w-full border-t border-white/5 pt-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-lg font-bold uppercase tracking-wider text-white">Trending Battles</h2>
            <p className="text-xs text-gray-500 mt-1">Most popular matchups in the community</p>
          </div>
          <Link
            href="/leaderboard"
            className="text-xs font-bold uppercase tracking-widest text-cyber-blue glow-text-cyan hover:underline flex items-center gap-1"
          >
            Full Leaderboard
            <span>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mockTrendingDebates.map((d) => (
            <div
              key={d.id}
              className="glass-panel border border-white/5 rounded-2xl p-5 hover:border-white/15 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="px-2 py-0.5 text-[9px] font-black tracking-wider bg-cyber-purple/10 text-cyber-purple border border-cyber-purple/20 rounded uppercase">
                  {d.style}
                </span>
                <span className="text-[9px] text-gray-500 flex items-center gap-1 font-mono">
                  <Flame size={10} className="text-orange-500" />
                  {d.votes} votes
                </span>
              </div>

              <h3 className="text-xs sm:text-sm font-bold text-white tracking-wide leading-snug mb-4 line-clamp-2">
                "{d.topic}"
              </h3>

              <div className="flex items-center justify-between py-2 border-t border-b border-white/5 my-3">
                <div className="flex items-center gap-1.5">
                  <span className="text-lg">{d.pA.avatar}</span>
                  <span className="text-[10px] font-semibold text-gray-300">{d.pA.name}</span>
                </div>
                <span className="text-[9px] font-black text-cyber-pink">VS</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-lg">{d.pB.avatar}</span>
                  <span className="text-[10px] font-semibold text-gray-300">{d.pB.name}</span>
                </div>
              </div>

              <Link
                href={`/arena/${d.id}`}
                className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[10px] font-bold text-center text-gray-300 uppercase tracking-widest transition-all duration-200 mt-2 block"
              >
                Watch Arena Replay
              </Link>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
