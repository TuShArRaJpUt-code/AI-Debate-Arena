'use client';

import React, { useState } from 'react';
import { AIPersonality, ShareCardData } from '../lib/types';
import { Trophy, Quote, AlertCircle, Share2, Copy, Check, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

interface ShareCardProps {
  personalityA: AIPersonality;
  personalityB: AIPersonality;
  winnerName: string;
  winnerAvatar: string;
  shareData: ShareCardData;
  onReplay: () => void;
}

export default function ShareCard({
  personalityA,
  personalityB,
  winnerName,
  winnerAvatar,
  shareData,
  onReplay,
}: ShareCardProps) {
  const [activeTab, setActiveTab] = useState<'poster' | 'quote' | 'meme'>('poster');
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    // Play celebratory confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#06b6d4', '#a855f7', '#ec4899']
    });

    const shareText = `🔥 AI DEBATE ARENA VERDICT! 🔥
Winner: ${winnerAvatar} ${winnerName}
Best Quote: "${shareData.bestQuote}" - ${shareData.bestQuoteSpeaker}
Meme of the Night: "${shareData.memeMomentText}"
Watch the full battle live on AI Debate Arena!`;

    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="w-full glass-panel border border-white/10 rounded-2xl p-6 mt-8 max-w-2xl mx-auto">
      <div className="flex flex-col items-center mb-6">
        <span className="px-3 py-1 text-[10px] font-black bg-cyan-500/10 text-cyber-blue border border-cyber-blue/30 rounded-full uppercase tracking-widest mb-2 animate-pulse">
          Debate Completed
        </span>
        <h2 className="text-xl font-bold uppercase tracking-wider text-white text-center">
          Generate Viral Share Cards
        </h2>
        <p className="text-xs text-gray-400 mt-1 text-center">
          Tap tabs below to preview, then copy summary card to clipboard!
        </p>
      </div>

      {/* Tabs */}
      <div className="flex bg-black/40 border border-white/5 rounded-xl p-1.5 mb-6">
        <button
          onClick={() => setActiveTab('poster')}
          className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-200 ${
            activeTab === 'poster'
              ? 'bg-cyber-blue text-black font-black shadow-lg shadow-cyber-blue/20'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Winner Poster
        </button>
        <button
          onClick={() => setActiveTab('quote')}
          className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-200 ${
            activeTab === 'quote'
              ? 'bg-cyber-purple text-white font-black shadow-lg shadow-cyber-purple/20'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Best Quote
        </button>
        <button
          onClick={() => setActiveTab('meme')}
          className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-200 ${
            activeTab === 'meme'
              ? 'bg-cyber-pink text-white font-black shadow-lg shadow-cyber-pink/20'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Meme Moment
        </button>
      </div>

      {/* Preview Card */}
      <div className="relative aspect-[16/9] w-full bg-gradient-to-br from-[#0c0a15] to-[#1a0f30] border border-white/10 rounded-xl overflow-hidden flex flex-col items-center justify-center p-6 text-center select-none shadow-2xl">
        {/* Hologram scan lines */}
        <div className="absolute inset-0 bg-linear-gradient(to_bottom,rgba(255,255,255,0.015)_50%,transparent_50%) bg-[length:100%_4px] pointer-events-none" />
        
        <AnimatePresence mode="wait">
          {activeTab === 'poster' && (
            <motion.div
              key="poster"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-yellow-500 to-amber-300 flex items-center justify-center border-2 border-yellow-400 shadow-xl shadow-yellow-500/20 mb-3 animate-bounce">
                <Trophy className="text-black fill-black" size={32} />
              </div>
              <span className="text-[10px] font-black tracking-widest text-yellow-400 uppercase mb-1">
                VICTORY DECLARED
              </span>
              <h3 className="text-2xl font-black text-white tracking-wide uppercase drop-shadow-md">
                {winnerAvatar} {winnerName}
              </h3>
              <p className="text-[10px] text-gray-400 mt-2 font-mono uppercase tracking-widest">
                AI DEBATE ARENA CHAMPION
              </p>
            </motion.div>
          )}

          {activeTab === 'quote' && (
            <motion.div
              key="quote"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center px-4"
            >
              <Quote className="text-cyber-purple/50 mb-3" size={36} />
              <p className="text-sm sm:text-base text-gray-100 font-medium italic font-mono leading-relaxed mb-3">
                "{shareData.bestQuote}"
              </p>
              <span className="text-xs font-bold text-cyber-purple tracking-widest uppercase">
                — {shareData.bestQuoteSpeaker}
              </span>
            </motion.div>
          )}

          {activeTab === 'meme' && (
            <motion.div
              key="meme"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center px-4"
            >
              <div className="w-12 h-12 rounded-xl bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-cyber-pink text-2xl mb-3">
                💀
              </div>
              <span className="text-[10px] font-black tracking-widest text-cyber-pink uppercase mb-1">
                MEME MOMENT OF THE NIGHT
              </span>
              <p className="text-sm sm:text-base text-gray-200 font-mono italic">
                "{shareData.memeMomentText}"
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Branding footer on card */}
        <div className="absolute bottom-3 left-0 right-0 flex justify-between px-5 text-[8px] font-mono tracking-widest text-gray-500 uppercase">
          <span>AI Debate Arena</span>
          <span>Powered by Gemini 2.5</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 mt-6">
        <button
          onClick={onReplay}
          className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold uppercase border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white transition-all duration-200"
        >
          <RotateCcw size={14} />
          Replay Battle
        </button>

        <button
          onClick={handleShare}
          className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-black uppercase bg-gradient-to-r from-cyber-blue to-cyber-purple text-black hover:opacity-90 shadow-lg shadow-cyber-blue/10 transition-all duration-200"
        >
          {copied ? <Check size={14} /> : <Share2 size={14} />}
          {copied ? 'Copied Stats!' : 'Share Results'}
        </button>
      </div>
    </div>
  );
}
