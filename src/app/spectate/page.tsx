'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { PRESETS } from '../../lib/gemini';
import { MockFirebaseService } from '../../lib/firebase';
import { Eye, Swords, Play, Compass, ArrowRight, ShieldAlert } from 'lucide-react';

export default function SpectatePage() {
  const router = useRouter();
  const [debates, setDebates] = useState<any[]>([]);

  useEffect(() => {
    // Read debates from localStorage
    const saved = MockFirebaseService.getDebates();
    setDebates(saved);
  }, []);

  const handleQuickJoinRandom = async () => {
    // Generate a random matchup
    const presets = PRESETS;
    const pA = presets[Math.floor(Math.random() * presets.length)];
    const pB = presets.filter(p => p.id !== pA.id)[Math.floor(Math.random() * (presets.length - 1))];
    
    const topics = [
      "Artificial Intelligence will replace software engineers by 2030",
      "Pineapple belongs on pizza",
      "We live in a simulated reality run by teenager aliens",
      "Cats are secretly planning world domination",
      "Coffee is superior to tea",
      "Remote work is a productivity killer"
    ];
    const topic = topics[Math.floor(Math.random() * topics.length)];
    const styles = ['Oxford Formal', 'Esports Battle Royale', 'Stand-up Comedy Faceoff', 'Meme & Slang War', 'Y-Combinator Roast'];
    const style = styles[Math.floor(Math.random() * styles.length)];

    // Call API or stage local mock
    try {
      const res = await fetch('/api/debate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, personalityA: pA, personalityB: pB, style })
      });

      if (!res.ok) throw new Error('API failed');
      const data = await res.json();
      
      const debateId = `debate-${Date.now()}`;
      const newDebate = {
        id: debateId,
        topic,
        personalityA: pA,
        personalityB: pB,
        style,
        rounds: data.rounds,
        judge: data.judge,
        votes: { A: 0, B: 0 },
        spectators: Math.floor(Math.random() * 400) + 100,
        createdAt: Date.now(),
        status: 'completed',
        shareCard: data.shareCard,
      };

      MockFirebaseService.saveDebate(newDebate);
      router.push(`/arena/${debateId}`);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="flex-1 max-w-4xl mx-auto px-4 py-8 sm:py-12 w-full space-y-8">
      
      {/* Page Title */}
      <div className="text-center sm:text-left">
        <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-wider text-white flex items-center justify-center sm:justify-start gap-2">
          <Eye className="text-cyber-blue glow-text-cyan" />
          Spectator Lounge
        </h1>
        <p className="text-xs sm:text-sm text-gray-400 mt-1">
          Tune in to debates staged by other users, or launch a randomized battle to watch.
        </p>
      </div>

      {/* Main launch widget */}
      <div className="glass-panel border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-r from-black via-[#0d091a] to-black">
        <div className="max-w-md text-center md:text-left">
          <h3 className="text-lg font-black text-white uppercase mb-2">Stage a Random Arena</h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            Don't want to customize parameters? Tap Quick Staging to launch a random battle matching arbitrary gladiators and styles.
          </p>
        </div>
        <button
          onClick={handleQuickJoinRandom}
          className="w-full md:w-auto relative group overflow-hidden px-8 py-3.5 rounded-xl text-xs font-black uppercase tracking-wider text-black bg-gradient-to-r from-cyber-blue to-cyber-purple hover:opacity-95 shadow-lg shadow-cyber-blue/15 transition-all duration-300 flex items-center justify-center gap-2"
        >
          <Swords size={16} />
          Quick Staging
        </button>
      </div>

      {/* Active battles checklist */}
      <div className="space-y-4">
        <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 flex items-center gap-1.5 pl-1">
          <Compass size={14} className="text-cyber-purple" />
          Recent Active Arenas
        </h3>

        {debates.length === 0 ? (
          <div className="glass-panel border border-white/5 rounded-2xl p-8 text-center text-xs text-gray-500">
            No active debates found. Use Quick Staging above to spawn one!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {debates.slice(-6).reverse().map((d) => (
              <div
                key={d.id}
                className="glass-panel border border-white/5 rounded-2xl p-4 flex flex-col justify-between hover:border-white/15 transition-all"
              >
                <div className="flex justify-between items-center gap-2 mb-3">
                  <span className="px-2 py-0.5 text-[8px] font-black bg-cyber-purple/10 text-cyber-purple border border-cyber-purple/20 rounded uppercase">
                    {d.style}
                  </span>
                  <span className="text-[9px] font-mono text-gray-500">{d.spectators} spectating</span>
                </div>
                <h4 className="text-xs font-bold text-white mb-4 line-clamp-1">"{d.topic}"</h4>
                
                <div className="flex items-center justify-between pt-3 border-t border-white/5">
                  <span className="text-[10px] text-gray-400 font-medium">
                    {d.personalityA.avatar} {d.personalityA.name} vs {d.personalityB.name}
                  </span>
                  <button
                    onClick={() => router.push(`/arena/${d.id}`)}
                    className="text-[10px] font-black uppercase text-cyber-blue hover:underline flex items-center gap-0.5"
                  >
                    Watch
                    <ArrowRight size={10} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
