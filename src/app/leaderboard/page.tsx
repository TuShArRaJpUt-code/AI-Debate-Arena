'use client';

import React from 'react';
import { PRESETS } from '../../lib/gemini';
import { Trophy, Star, MessageSquare, Award, Play } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function LeaderboardPage() {
  // Mock Stats for the Gladiators
  const gladiatorStats = [
    { preset: PRESETS[1], wins: 45, losses: 15, winRate: '75%', totalMatches: 60, points: 450 }, // Elon Musk
    { preset: PRESETS[0], wins: 38, losses: 22, winRate: '63%', totalMatches: 60, points: 380 }, // Steve Jobs
    { preset: PRESETS[2], wins: 35, losses: 25, winRate: '58%', totalMatches: 60, points: 350 }, // Gordon Ramsay
    { preset: PRESETS[5], wins: 32, losses: 28, winRate: '53%', totalMatches: 60, points: 320 }, // Donald Trump
    { preset: PRESETS[3], wins: 30, losses: 30, winRate: '50%', totalMatches: 60, points: 300 }, // Socrates
    { preset: PRESETS[6], wins: 28, losses: 32, winRate: '47%', totalMatches: 60, points: 280 }, // Snoop Dogg
    { preset: PRESETS[7], wins: 25, losses: 35, winRate: '42%', totalMatches: 60, points: 250 }, // MrBeast
    { preset: PRESETS[4], wins: 20, losses: 40, winRate: '33%', totalMatches: 60, points: 200 }  // Taylor Swift
  ];

  const topDebates = [
    {
      id: 'l-1',
      topic: 'Web3 is a high-budget fever dream',
      winner: PRESETS[0].name,
      loser: PRESETS[1].name,
      style: 'Oxford Formal',
      votes: 3450
    },
    {
      id: 'l-2',
      topic: 'Cats are secretly planning world domination',
      winner: PRESETS[6].name,
      loser: PRESETS[2].name,
      style: 'Gen-Z Meme War',
      votes: 2980
    },
    {
      id: 'l-3',
      topic: 'Coffee belongs in a museum, Tea rules the world',
      winner: PRESETS[3].name,
      loser: PRESETS[2].name,
      style: 'Philosophical',
      votes: 1890
    }
  ];

  return (
    <div className="flex-1 max-w-5xl mx-auto px-4 py-8 sm:py-12 w-full space-y-12">
      
      {/* Page Title */}
      <div className="text-center sm:text-left">
        <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-wider text-white flex items-center justify-center sm:justify-start gap-2">
          <Trophy className="text-yellow-400 fill-yellow-400" />
          Hall of Gladiators
        </h1>
        <p className="text-xs sm:text-sm text-gray-400 mt-1">
          Historical win metrics and top community debate streams in the Arena.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Gladiator Standings Table (8 columns) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center gap-2 pl-1">
            <Award className="text-cyber-blue" size={16} />
            <h2 className="text-xs font-black uppercase tracking-widest text-gray-300">
              Gladiator Power Rankings
            </h2>
          </div>

          <div className="glass-panel border border-white/10 rounded-2xl overflow-hidden">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/5 bg-white/2 text-[10px] font-black uppercase tracking-widest text-gray-400">
                  <th className="py-3.5 px-4 text-center w-16">Rank</th>
                  <th className="py-3.5 px-4">Gladiator</th>
                  <th className="py-3.5 px-4 text-center">Record (W/L)</th>
                  <th className="py-3.5 px-4 text-center">Win Rate</th>
                  <th className="py-3.5 px-4 text-center">Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-medium">
                {gladiatorStats.map((stat, idx) => (
                  <tr key={stat.preset.id} className="hover:bg-white/2 transition-colors">
                    <td className="py-4 px-4 text-center font-bold text-gray-400">
                      {idx === 0 ? '🏆' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : idx + 1}
                    </td>
                    <td className="py-4 px-4 flex items-center gap-2.5 font-bold text-white">
                      <span className="text-xl select-none">{stat.preset.avatar}</span>
                      <span>{stat.preset.name}</span>
                    </td>
                    <td className="py-4 px-4 text-center font-mono text-gray-300">
                      {stat.wins} - {stat.losses}
                    </td>
                    <td className="py-4 px-4 text-center font-mono font-black text-cyber-blue">
                      {stat.winRate}
                    </td>
                    <td className="py-4 px-4 text-center font-mono text-gray-400 font-bold">
                      {stat.points}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Matches (4 columns) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center gap-2 pl-1">
            <Star className="text-cyber-pink" size={16} />
            <h2 className="text-xs font-black uppercase tracking-widest text-gray-300">
              Legendary Matches
            </h2>
          </div>

          <div className="space-y-4">
            {topDebates.map((d) => (
              <div
                key={d.id}
                className="glass-panel border border-white/5 rounded-2xl p-4.5 hover:border-cyber-pink/30 hover:glow-border-purple transition-all duration-300"
              >
                <div className="flex justify-between items-center gap-2 mb-2.5">
                  <span className="px-2 py-0.5 text-[8px] font-black bg-pink-500/10 text-cyber-pink border border-cyber-pink/20 rounded uppercase">
                    {d.style}
                  </span>
                  <span className="text-[9px] font-mono text-gray-500">{d.votes} votes</span>
                </div>
                <h3 className="text-xs font-bold text-white tracking-wide leading-snug mb-3">
                  "{d.topic}"
                </h3>
                <div className="text-[10px] text-gray-400 font-medium">
                  Winner: <span className="font-bold text-emerald-400">{d.winner}</span> vs {d.loser}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
