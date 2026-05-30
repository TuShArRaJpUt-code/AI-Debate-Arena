'use client';

import React from 'react';
import { AIPersonality } from '../lib/types';
import { Heart } from 'lucide-react';

interface VoteBarProps {
  personalityA: AIPersonality;
  personalityB: AIPersonality;
  votes: { A: number; B: number };
  onVote: (role: 'A' | 'B') => void;
  userVoted: 'A' | 'B' | null;
}

export default function VoteBar({
  personalityA,
  personalityB,
  votes,
  onVote,
  userVoted,
}: VoteBarProps) {
  const total = votes.A + votes.B || 2;
  const pctA = Math.round((votes.A / total) * 100);
  const pctB = 100 - pctA;

  return (
    <div className="w-full glass-panel border border-white/10 rounded-2xl p-4 sm:p-6 mb-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-bold tracking-widest uppercase text-cyber-blue glow-text-cyan flex items-center gap-1.5">
          <Heart size={14} className="animate-pulse text-red-500 fill-red-500" />
          Live Audience Hype Meter
        </h3>
        <span className="text-[10px] font-mono text-gray-400">
          Total Votes: {votes.A + votes.B}
        </span>
      </div>

      {/* Progress bar wrapper */}
      <div className="relative w-full h-8 bg-gray-900/60 rounded-full overflow-hidden border border-white/10 flex">
        {/* Hype A */}
        <div
          className="h-full bg-gradient-to-r from-cyan-600 to-blue-500 relative transition-all duration-700 ease-out flex items-center justify-start pl-4"
          style={{ width: `${pctA}%` }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.08)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.08)_50%,rgba(255,255,255,0.08)_75%,transparent_75%,transparent)] bg-[length:15px_15px] animate-[pulse_3s_linear_infinite]" />
          <span className="font-black text-sm text-white drop-shadow-md z-10">{pctA}%</span>
        </div>

        {/* Mid-point line separator */}
        <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-white/20 transform -translate-x-1/2 z-20" />

        {/* Hype B */}
        <div
          className="h-full bg-gradient-to-l from-pink-600 to-purple-600 relative transition-all duration-700 ease-out flex items-center justify-end pr-4"
          style={{ width: `${pctB}%` }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.08)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.08)_50%,rgba(255,255,255,0.08)_75%,transparent_75%,transparent)] bg-[length:15px_15px] animate-[pulse_3s_linear_infinite]" />
          <span className="font-black text-sm text-white drop-shadow-md z-10">{pctB}%</span>
        </div>
      </div>

      {/* Interactive buttons */}
      <div className="flex gap-4 mt-4">
        <button
          onClick={() => onVote('A')}
          disabled={userVoted === 'A'}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold uppercase border transition-all duration-300 ${
            userVoted === 'A'
              ? 'bg-cyan-500/25 border-cyan-500/50 text-cyan-300 glow-border-cyan cursor-default'
              : 'bg-cyan-950/40 border-cyan-500/30 text-cyan-400 hover:bg-cyan-950/70 hover:border-cyan-400 hover:glow-border-cyan hover:scale-[1.02]'
          }`}
        >
          Vote {personalityA.name} {userVoted === 'A' && '✓'}
        </button>

        <button
          onClick={() => onVote('B')}
          disabled={userVoted === 'B'}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold uppercase border transition-all duration-300 ${
            userVoted === 'B'
              ? 'bg-pink-500/25 border-pink-500/50 text-pink-300 glow-border-purple cursor-default'
              : 'bg-pink-950/40 border-pink-500/30 text-pink-400 hover:bg-pink-950/70 hover:border-pink-400 hover:glow-border-purple hover:scale-[1.02]'
          }`}
        >
          Vote {personalityB.name} {userVoted === 'B' && '✓'}
        </button>
      </div>
    </div>
  );
}
