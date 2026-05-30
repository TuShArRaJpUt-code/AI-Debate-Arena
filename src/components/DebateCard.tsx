'use client';

import React from 'react';
import Link from 'next/link';
import { Debate } from '../lib/types';
import { Play, Flame, Heart, BookOpen, MessageCircle } from 'lucide-react';

interface DebateCardProps {
  debate: Debate;
}

export default function DebateCard({ debate }: DebateCardProps) {
  const { id, topic, personalityA, personalityB, style, votes, status } = debate;
  const totalVotes = votes.A + votes.B;

  return (
    <div className="relative group overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-black/80 to-[#120d20]/80 p-5 hover:border-cyber-blue/40 hover:glow-border-cyan transition-all duration-300 flex flex-col h-full">
      {/* Decorative scanner/laser effect on hover */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-cyber-blue to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-[pulse_1.5s_infinite] transition-all pointer-events-none" />

      {/* Style & Status Badge */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="px-2.5 py-0.5 text-[9px] font-black tracking-wider bg-cyber-purple/10 text-cyber-purple border border-cyber-purple/20 rounded uppercase">
          {style}
        </span>
        <span className={`px-2 py-0.5 text-[9px] font-bold tracking-widest uppercase rounded flex items-center gap-1 ${
          status === 'completed' 
            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
            : 'bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse'
        }`}>
          <Flame size={10} className={status === 'active' ? 'animate-bounce' : ''} />
          {status}
        </span>
      </div>

      {/* Topic Title */}
      <h3 className="text-sm sm:text-base font-bold text-white tracking-wide mb-4 line-clamp-2 group-hover:text-cyber-blue transition-colors duration-200">
        "{topic}"
      </h3>

      {/* Avatars Duel Section */}
      <div className="flex items-center justify-around bg-black/40 border border-white/5 rounded-xl py-3 px-2 mb-4">
        {/* Personality A */}
        <div className="flex flex-col items-center gap-1.5 text-center w-5/12">
          <span className="text-2xl">{personalityA.avatar}</span>
          <span className="text-[11px] font-semibold text-gray-300 truncate w-full">{personalityA.name}</span>
          <span className="text-[9px] font-mono text-cyan-400">{votes.A} votes</span>
        </div>

        {/* VS Divider */}
        <div className="text-[10px] font-black text-cyber-pink glow-text-pink">VS</div>

        {/* Personality B */}
        <div className="flex flex-col items-center gap-1.5 text-center w-5/12">
          <span className="text-2xl">{personalityB.avatar}</span>
          <span className="text-[11px] font-semibold text-gray-300 truncate w-full">{personalityB.name}</span>
          <span className="text-[9px] font-mono text-purple-400">{votes.B} votes</span>
        </div>
      </div>

      {/* Footer Info */}
      <div className="mt-auto flex items-center justify-between pt-3 border-t border-white/5">
        <span className="text-[10px] font-mono text-gray-500 flex items-center gap-1">
          <Heart size={10} className="text-red-500 fill-red-500" />
          {totalVotes} total hype
        </span>

        <Link
          href={`/arena/${id}`}
          className="inline-flex items-center gap-1 text-[10px] font-black tracking-widest text-cyber-blue uppercase group-hover:underline"
        >
          {status === 'completed' ? 'Replay' : 'Enter Arena'}
          <Play size={10} className="fill-current" />
        </Link>
      </div>
    </div>
  );
}
