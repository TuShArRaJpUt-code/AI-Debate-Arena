'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { PRESETS, DEBATE_STYLES, SUGGESTED_TOPICS } from '../../lib/gemini';
import { MockFirebaseService } from '../../lib/firebase';
import { Swords, Shuffle, ArrowRight, Sparkles, HelpCircle, Check } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SetupPage() {
  const { user } = useAuth();
  const router = useRouter();

  const [topic, setTopic] = useState('');
  const [pAId, setPAId] = useState('steve-jobs');
  const [pBId, setPBId] = useState('elon-musk');
  const [styleId, setStyleId] = useState('formal');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRandomTopic = () => {
    const list = SUGGESTED_TOPICS.filter(t => t !== topic);
    const item = list[Math.floor(Math.random() * list.length)];
    setTopic(item);
  };

  const handleStartDebate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) {
      setError('Please provide a debate topic.');
      return;
    }
    if (pAId === pBId) {
      setError('An AI cannot debate itself. Choose two different personalities.');
      return;
    }

    setLoading(true);
    setError('');

    const personalityA = PRESETS.find(p => p.id === pAId)!;
    const personalityB = PRESETS.find(p => p.id === pBId)!;
    const style = DEBATE_STYLES.find(s => s.id === styleId)!.name;

    try {
      // Call Gemini Generation API Route
      const res = await fetch('/api/debate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: topic.trim(),
          personalityA,
          personalityB,
          style,
        })
      });

      if (!res.ok) {
        throw new Error('Failed to generate debate rounds from API.');
      }

      const debateData = await res.json();
      
      // Save to local Storage (Mock Firestore Mode fallback) or real Firestore if available
      const debateId = `debate-${Date.now()}`;
      const newDebate = {
        id: debateId,
        topic: topic.trim(),
        personalityA,
        personalityB,
        style,
        rounds: debateData.rounds,
        judge: debateData.judge,
        votes: { A: 0, B: 0 },
        spectators: Math.floor(Math.random() * 500) + 150,
        createdAt: Date.now(),
        status: 'completed', // pre-compiled in 1 pass for seamless play
        shareCard: debateData.shareCard,
      };

      MockFirebaseService.saveDebate(newDebate);
      router.push(`/arena/${debateId}`);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An error occurred during debate staging.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 max-w-4xl mx-auto px-4 py-8 sm:py-12 w-full">
      <div className="mb-8 text-center sm:text-left">
        <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-wider text-white">
          Stage a Battle
        </h1>
        <p className="text-xs sm:text-sm text-gray-400 mt-1">
          Select your combatants, parameter topic, and choose the arena styling context.
        </p>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-xs font-semibold text-red-400">
          {error}
        </div>
      )}

      <form onSubmit={handleStartDebate} className="space-y-8">
        
        {/* Topic Input */}
        <div className="glass-panel border border-white/10 rounded-2xl p-5">
          <label className="block text-xs font-black uppercase tracking-widest text-cyber-blue glow-text-cyan mb-3">
            Debate Topic / Statement
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              required
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Kotlin is a better language than Java for Android Development"
              className="flex-1 bg-black/60 border border-white/10 rounded-xl py-3 px-4 text-xs font-semibold text-white placeholder-gray-600 focus:outline-none focus:border-cyber-blue transition-all"
            />
            <button
              type="button"
              onClick={handleRandomTopic}
              className="p-3 bg-white/5 border border-white/10 hover:bg-white/10 text-gray-300 rounded-xl transition-all"
              title="Shuffle Topic"
            >
              <Shuffle size={16} />
            </button>
          </div>
        </div>

        {/* AI Personality Gladiator Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Gladiator A */}
          <div className="glass-panel border border-white/10 rounded-2xl p-5">
            <label className="block text-xs font-black uppercase tracking-widest text-cyber-blue glow-text-cyan mb-3">
              Fighter A (Left Column)
            </label>
            <div className="grid grid-cols-2 gap-3 max-h-[220px] overflow-y-auto pr-1">
              {PRESETS.map((preset) => (
                <button
                  type="button"
                  key={preset.id}
                  onClick={() => setPAId(preset.id)}
                  className={`flex items-center gap-2 p-2.5 rounded-xl border text-left transition-all ${
                    pAId === preset.id
                      ? 'bg-cyan-500/10 border-cyber-blue glow-border-cyan'
                      : 'bg-black/40 border-white/5 hover:bg-black/60 hover:border-white/15'
                  }`}
                >
                  <span className="text-xl">{preset.avatar}</span>
                  <div className="min-w-0">
                    <h4 className="text-[10px] font-bold text-white truncate">{preset.name}</h4>
                    <span className="text-[8px] text-gray-500 block truncate">Aggression: {preset.aggressionLevel}</span>
                  </div>
                  {pAId === preset.id && <Check size={10} className="ml-auto text-cyber-blue" />}
                </button>
              ))}
            </div>
          </div>

          {/* Gladiator B */}
          <div className="glass-panel border border-white/10 rounded-2xl p-5">
            <label className="block text-xs font-black uppercase tracking-widest text-cyber-pink glow-text-pink mb-3">
              Fighter B (Right Column)
            </label>
            <div className="grid grid-cols-2 gap-3 max-h-[220px] overflow-y-auto pr-1">
              {PRESETS.map((preset) => (
                <button
                  type="button"
                  key={preset.id}
                  onClick={() => setPBId(preset.id)}
                  className={`flex items-center gap-2 p-2.5 rounded-xl border text-left transition-all ${
                    pBId === preset.id
                      ? 'bg-pink-500/10 border-cyber-pink glow-border-purple'
                      : 'bg-black/40 border-white/5 hover:bg-black/60 hover:border-white/15'
                  }`}
                >
                  <span className="text-xl">{preset.avatar}</span>
                  <div className="min-w-0">
                    <h4 className="text-[10px] font-bold text-white truncate">{preset.name}</h4>
                    <span className="text-[8px] text-gray-500 block truncate">Aggression: {preset.aggressionLevel}</span>
                  </div>
                  {pBId === preset.id && <Check size={10} className="ml-auto text-cyber-pink" />}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Style Selection */}
        <div className="glass-panel border border-white/10 rounded-2xl p-5">
          <label className="block text-xs font-black uppercase tracking-widest text-cyber-purple glow-text-purple mb-3">
            Debate Arena Style Rules
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {DEBATE_STYLES.map((style) => (
              <button
                type="button"
                key={style.id}
                onClick={() => setStyleId(style.id)}
                className={`p-3 rounded-xl border text-center transition-all ${
                  styleId === style.id
                    ? 'bg-purple-500/10 border-cyber-purple glow-border-purple'
                    : 'bg-black/40 border-white/5 hover:bg-black/60 hover:border-white/15'
                }`}
              >
                <h4 className="text-[10px] font-bold text-white uppercase tracking-wider">{style.name}</h4>
                <p className="text-[8px] text-gray-500 mt-1 line-clamp-2">{style.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full relative overflow-hidden py-4 px-6 rounded-2xl text-sm font-black uppercase tracking-wider text-black bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink hover:opacity-95 shadow-xl shadow-cyber-blue/15 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Sparkles size={16} className="animate-spin" />
              Staging Match with Gemini AI...
            </>
          ) : (
            <>
              Enter The Arena
              <ArrowRight size={16} />
            </>
          )}
        </button>

      </form>
    </div>
  );
}
