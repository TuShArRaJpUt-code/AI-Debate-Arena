'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { MockFirebaseService } from '../../../lib/firebase';
import { Debate, SpeechRound } from '../../../lib/types';
import VoteBar from '../../../components/VoteBar';
import AudienceChat from '../../../components/AudienceChat';
import FactChecker from '../../../components/FactChecker';
import ShareCard from '../../../components/ShareCard';
import { Swords, Play, Trophy, Users, ShieldAlert, Cpu, Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function ArenaPage() {
  const params = useParams();
  const router = useRouter();
  const debateId = params.id as string;

  const [debate, setDebate] = useState<Debate | null>(null);
  const [currentRoundIdx, setCurrentRoundIdx] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [typing, setTyping] = useState(false);
  const [phase, setPhase] = useState<'intro' | 'debating' | 'judging' | 'completed'>('intro');
  const [userVoted, setUserVoted] = useState<'A' | 'B' | null>(null);
  const [votes, setVotes] = useState({ A: 50, B: 50 });
  const [ttsEnabled, setTtsEnabled] = useState(false);

  useEffect(() => {
    // Load debate from Mock Firebase/local Storage
    const data = MockFirebaseService.getDebateById(debateId);
    if (data) {
      setDebate(data);
      // Randomize initial votes around 50/50
      setVotes({
        A: Math.floor(Math.random() * 30) + 40,
        B: Math.floor(Math.random() * 30) + 40,
      });
    } else {
      router.push('/');
    }
  }, [debateId, router]);

  const activeRound: SpeechRound | null = debate && phase === 'debating' 
    ? debate.rounds[currentRoundIdx] 
    : null;

  // Ambient Battle Synth LFO Drone Engine
  useEffect(() => {
    if (phase !== 'debating' || typeof window === 'undefined') return;
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;

    let cleanup: (() => void) | null = null;
    try {
      const audioCtx = new AudioContextClass();
      const gainNode = audioCtx.createGain();
      gainNode.gain.setValueAtTime(0.015, audioCtx.currentTime); // Low background volume

      const osc1 = audioCtx.createOscillator();
      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(65.41, audioCtx.currentTime); // C2 drone

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(120, audioCtx.currentTime);

      const lfo = audioCtx.createOscillator();
      lfo.frequency.setValueAtTime(1.5, audioCtx.currentTime); // Slow pulse

      const lfoGain = audioCtx.createGain();
      lfoGain.gain.setValueAtTime(40, audioCtx.currentTime);

      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      osc1.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      osc1.start();
      lfo.start();

      cleanup = () => {
        try {
          osc1.stop();
          lfo.stop();
          audioCtx.close();
        } catch (e) {
          // ignore already stopped context
        }
      };
    } catch (err) {
      console.warn('Web Audio context blocked or not supported:', err);
    }

    return () => {
      if (cleanup) cleanup();
    };
  }, [phase]);

  // TTS Engine
  const speakText = (text: string, speakerId: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    
    switch (speakerId) {
      case 'steve-jobs':
        utterance.rate = 0.95;
        utterance.pitch = 0.95;
        break;
      case 'elon-musk':
        utterance.rate = 1.05;
        utterance.pitch = 1.1;
        break;
      case 'gordon-ramsay':
        utterance.rate = 1.25;
        utterance.pitch = 0.9;
        break;
      case 'socrates':
        utterance.rate = 0.85;
        utterance.pitch = 0.8;
        break;
      case 'taylor-swift':
        utterance.rate = 1.0;
        utterance.pitch = 1.25;
        break;
      case 'donald-trump':
        utterance.rate = 1.1;
        utterance.pitch = 0.85;
        break;
      case 'snoop-dogg':
        utterance.rate = 0.8;
        utterance.pitch = 0.9;
        break;
      case 'mrbeast':
        utterance.rate = 1.3;
        utterance.pitch = 1.15;
        break;
      default:
        utterance.rate = 1.0;
        utterance.pitch = 1.0;
        break;
    }

    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      if (speakerId === 'taylor-swift') {
        const femaleVoice = voices.find(v => {
          const name = v.name.toLowerCase();
          return name.includes('female') || name.includes('zira') || name.includes('samantha') || name.includes('hazel') || name.includes('karen') || name.includes('elsa') || name.includes('google us english') || name.includes('victoria') || name.includes('haruka') || name.includes('kyoko');
        });
        if (femaleVoice) utterance.voice = femaleVoice;
      } else {
        const maleVoice = voices.find(v => {
          const name = v.name.toLowerCase();
          return name.includes('male') || name.includes('david') || name.includes('microsoft david') || name.includes('mark') || name.includes('george') || name.includes('google uk english male') || name.includes('ravi') || name.includes('daniel');
        });
        if (maleVoice) utterance.voice = maleVoice;
      }
    }

    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    if (activeRound && ttsEnabled) {
      speakText(activeRound.content, activeRound.speakerId);
    } else {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    }
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [activeRound, ttsEnabled]);

  // Typing Effect
  useEffect(() => {
    if (!activeRound) return;

    setDisplayedText('');
    setTyping(true);
    let index = 0;
    const text = activeRound.content;
    
    // Quick typing speed: ~15ms per character
    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText((prev) => prev + text.charAt(index));
        index++;
      } else {
        clearInterval(interval);
        setTyping(false);
      }
    }, 15);

    return () => clearInterval(interval);
  }, [activeRound]);

  const handleNextRound = () => {
    if (!debate) return;
    
    // Add some random votes to the opponent based on active speaker round completion
    const speakerRole = activeRound?.role;
    setVotes(prev => ({
      A: prev.A + (speakerRole === 'A' ? Math.floor(Math.random() * 8) + 2 : Math.floor(Math.random() * 4)),
      B: prev.B + (speakerRole === 'B' ? Math.floor(Math.random() * 8) + 2 : Math.floor(Math.random() * 4)),
    }));

    if (currentRoundIdx < debate.rounds.length - 1) {
      setCurrentRoundIdx(prev => prev + 1);
    } else {
      // Finished all rounds, proceed to judging
      setPhase('judging');
      // Trigger small win confetti
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 }
      });
    }
  };

  const handleVote = (role: 'A' | 'B') => {
    if (userVoted) return;
    setUserVoted(role);
    setVotes(prev => ({
      ...prev,
      [role]: prev[role] + 15 // Hype up by 15 points
    }));
  };

  const handleRevealWinner = () => {
    setPhase('completed');
    
    // Play celebratory confetti
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.5 },
      colors: ['#a855f7', '#06b6d4', '#ec4899']
    });

    // Synthesize Retro Victory Fanfare
    if (typeof window !== 'undefined') {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        try {
          const audioCtx = new AudioContextClass();
          const playNote = (freq: number, start: number, duration: number) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime + start);
            gain.gain.setValueAtTime(0.12, audioCtx.currentTime + start);
            gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + start + duration);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(audioCtx.currentTime + start);
            osc.stop(audioCtx.currentTime + start + duration);
          };

          // Major triad upward arpeggio
          playNote(261.63, 0.0, 0.2); // C4
          playNote(329.63, 0.12, 0.2); // E4
          playNote(392.00, 0.24, 0.2); // G4
          playNote(523.25, 0.36, 0.55); // C5
        } catch (e) {
          // fallback
        }
      }
    }

    // TTS announcement of victory
    if (judge && ttsEnabled && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const announcement = `Victory declared! The winner of the arena battle is ${judge.winnerName}. Score: ${judge.scores[judge.winnerId]?.total} out of 10.`;
      const utterance = new SpeechSynthesisUtterance(announcement);
      utterance.rate = 1.0;
      utterance.pitch = 0.95; // referee style

      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        const refereeVoice = voices.find(v => v.name.toLowerCase().includes('google uk english male') || v.name.toLowerCase().includes('david') || v.name.toLowerCase().includes('male'));
        if (refereeVoice) utterance.voice = refereeVoice;
      }
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleReplay = () => {
    setCurrentRoundIdx(0);
    setDisplayedText('');
    setPhase('intro');
  };

  if (!debate) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <span className="text-sm font-semibold tracking-wider text-gray-500 uppercase animate-pulse">
          Loading Arena Config...
        </span>
      </div>
    );
  }

  const { topic, personalityA, personalityB, style, judge, shareCard } = debate;

  return (
    <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-8 py-6 w-full flex flex-col gap-6">
      
      {/* Header Info Banner */}
      <div className="glass-panel border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-0.5 text-[9px] font-black tracking-wider bg-cyber-purple/10 text-cyber-purple border border-cyber-purple/20 rounded uppercase">
            {style} Battle Rules
          </span>
          <h2 className="text-sm sm:text-base font-black text-white uppercase tracking-wider mt-1.5">
            "{topic}"
          </h2>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono text-gray-400">
          <span className="flex items-center gap-1.5">
            <Users size={14} className="text-cyber-blue" />
            {debate.spectators} Watching
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* LEFT COLUMN: Main Combat visualizer & round player (8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Split Screen Battle Stage */}
          <div className="glass-panel border border-white/10 rounded-3xl overflow-hidden aspect-[16/9] w-full flex relative bg-black/40">
            {/* Holographic grid scan lines on stage */}
            <div className="absolute inset-0 bg-linear-gradient(to_bottom,rgba(255,255,255,0.01)_50%,transparent_50%) bg-[length:100%_4px] pointer-events-none z-10" />

            {/* Left Fighter A */}
            <div className={`w-1/2 flex flex-col items-center justify-center p-6 transition-all duration-300 relative ${
              activeRound?.role === 'A' 
                ? 'bg-cyan-500/5 ring-2 ring-cyan-500/30' 
                : 'opacity-40'
            }`}>
              <div className="relative">
                <span className="text-5xl sm:text-7xl block mb-4 animate-[float_4s_infinite_ease-in-out]">
                  {personalityA.avatar}
                </span>
                {activeRound?.role === 'A' && (
                  <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-cyan-500"></span>
                  </span>
                )}
              </div>
              <h3 className="text-sm sm:text-lg font-black tracking-wide text-white uppercase">{personalityA.name}</h3>
              <span className="text-[9px] font-mono tracking-widest text-cyber-blue uppercase mt-1">GLADIATOR A</span>
            </div>

            {/* Stage Center VS Divider */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-black border-2 border-white/10 flex items-center justify-center text-xs font-black tracking-widest text-cyber-pink glow-text-pink shadow-lg">
                VS
              </div>
            </div>

            {/* Right Fighter B */}
            <div className={`w-1/2 flex flex-col items-center justify-center p-6 transition-all duration-300 relative ${
              activeRound?.role === 'B' 
                ? 'bg-pink-500/5 ring-2 ring-pink-500/30' 
                : 'opacity-40'
            }`}>
              <div className="relative">
                <span className="text-5xl sm:text-7xl block mb-4 animate-[float_4s_infinite_ease-in-out_2s]">
                  {personalityB.avatar}
                </span>
                {activeRound?.role === 'B' && (
                  <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-pink-500"></span>
                  </span>
                )}
              </div>
              <h3 className="text-sm sm:text-lg font-black tracking-wide text-white uppercase">{personalityB.name}</h3>
              <span className="text-[9px] font-mono tracking-widest text-cyber-pink uppercase mt-1">GLADIATOR B</span>
            </div>
          </div>

          {/* Transcript Box or Control Panel */}
          <div className="glass-panel border border-white/10 rounded-2xl p-5 flex flex-col min-h-[180px] bg-black/40">
            {phase === 'intro' && (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
                <Swords size={32} className="text-cyber-blue mb-3 animate-[pulse_2s_infinite]" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Are you ready for the debate?</h3>
                <p className="text-xs text-gray-400 mt-1 max-w-sm mb-4">
                  Match contains {debate.rounds.length} rounds including Opening Statements, Rebuttals, and AI Referee Verdicts.
                </p>
                <button
                  onClick={() => setPhase('debating')}
                  className="py-2.5 px-6 bg-gradient-to-r from-cyber-blue to-cyber-purple text-black font-black text-xs rounded-xl uppercase tracking-wider hover:opacity-90 flex items-center gap-1.5"
                >
                  <Play size={12} className="fill-black" />
                  Commence Showdown
                </button>
              </div>
            )}

            {phase === 'debating' && activeRound && (
              <div className="flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/5">
                  <span className={`w-2 h-2 rounded-full ${activeRound.role === 'A' ? 'bg-cyan-500 animate-pulse' : 'bg-pink-500 animate-pulse'}`} />
                  <span className="text-[10px] font-black tracking-widest uppercase text-gray-300">
                    {activeRound.stageName} Round — {activeRound.speakerName}
                  </span>
                  
                  {activeRound.memeMoment && (
                    <span className="ml-auto px-2 py-0.5 text-[8px] font-black bg-pink-500/10 text-cyber-pink border border-cyber-pink/20 rounded uppercase animate-bounce">
                      🔥 {activeRound.memeMoment}
                    </span>
                  )}
                </div>

                <div className="flex-1 text-sm sm:text-base font-semibold leading-relaxed text-slate-100 font-mono italic max-h-[140px] overflow-y-auto">
                  {displayedText}
                  {typing && <span className="inline-block w-2.5 h-4 bg-cyber-blue ml-0.5 animate-pulse" />}
                </div>

                <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <span className="text-[9px] font-mono text-gray-500 uppercase">
                      Round {currentRoundIdx + 1} of {debate.rounds.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => setTtsEnabled(!ttsEnabled)}
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[9px] font-black uppercase tracking-widest transition-all cursor-pointer ${
                        ttsEnabled
                          ? 'bg-cyan-500/10 border-cyber-blue text-cyber-blue glow-border-cyan'
                          : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
                      }`}
                    >
                      {ttsEnabled ? <Volume2 size={12} /> : <VolumeX size={12} />}
                      {ttsEnabled ? 'Voice ON' : 'Voice OFF'}
                    </button>
                  </div>
                  
                  <button
                    onClick={handleNextRound}
                    disabled={typing}
                    className="py-1.5 px-4 bg-white/5 border border-white/10 hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-bold text-gray-300 rounded-xl uppercase tracking-wider transition-all"
                  >
                    {currentRoundIdx === debate.rounds.length - 1 ? 'Finish Match' : 'Next Round'}
                  </button>
                </div>
              </div>
            )}

            {phase === 'judging' && judge && (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
                <Trophy size={36} className="text-yellow-400 mb-3 animate-[bounce_2s_infinite]" />
                <h3 className="text-base font-black text-white uppercase tracking-wider">AI Judge Referee is Computing Scores...</h3>
                <p className="text-xs text-gray-400 mt-1 max-w-sm mb-4">
                  Gemini is evaluating logic, factuality, humor, and roasts.
                </p>
                <button
                  onClick={handleRevealWinner}
                  className="py-2.5 px-6 bg-gradient-to-r from-yellow-500 to-amber-300 text-black font-black text-xs rounded-xl uppercase tracking-wider hover:opacity-90"
                >
                  Announce Winner
                </button>
              </div>
            )}

            {phase === 'completed' && judge && shareCard && (
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/5">
                  <Trophy size={16} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-[10px] font-black tracking-widest uppercase text-gray-300">
                    AI REFEREE VERDICT
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase">Verdict Summary:</h4>
                    <p className="text-xs text-gray-300 mt-1.5 leading-relaxed font-sans">
                      {judge.commentary}
                    </p>
                  </div>

                  <div className="space-y-3.5">
                    <h4 className="text-xs font-bold text-white uppercase">Score Breakdowns:</h4>
                    {/* Speaker A Score */}
                    <div>
                      <div className="flex justify-between text-[10px] font-bold text-cyan-400 uppercase">
                        <span>{personalityA.name}</span>
                        <span>{judge.scores[personalityA.id]?.total} / 10</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-900 rounded-full overflow-hidden mt-1">
                        <div className="h-full bg-cyan-400" style={{ width: `${(judge.scores[personalityA.id]?.total || 7) * 10}%` }} />
                      </div>
                    </div>

                    {/* Speaker B Score */}
                    <div>
                      <div className="flex justify-between text-[10px] font-bold text-pink-400 uppercase">
                        <span>{personalityB.name}</span>
                        <span>{judge.scores[personalityB.id]?.total} / 10</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-900 rounded-full overflow-hidden mt-1">
                        <div className="h-full bg-pink-400" style={{ width: `${(judge.scores[personalityB.id]?.total || 7) * 10}%` }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Fact check alerts row */}
          {activeRound && activeRound.factCheck && (
            <FactChecker factCheck={activeRound.factCheck} />
          )}

        </div>

        {/* RIGHT COLUMN: Interactive votes & chat sidebar (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <VoteBar
            personalityA={personalityA}
            personalityB={personalityB}
            votes={votes}
            onVote={handleVote}
            userVoted={userVoted}
          />

          <AudienceChat
            activeSpeakerName={activeRound ? activeRound.speakerName : ''}
            isDebating={phase === 'debating'}
          />
        </div>
      </div>

      {/* Share system row */}
      {phase === 'completed' && judge && shareCard && (
        <ShareCard
          personalityA={personalityA}
          personalityB={personalityB}
          winnerName={judge.winnerName}
          winnerAvatar={judge.winnerId === personalityA.id ? personalityA.avatar : personalityB.avatar}
          shareData={shareCard}
          onReplay={handleReplay}
        />
      )}

    </div>
  );
}
