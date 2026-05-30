'use client';

import React, { useEffect, useState, useRef } from 'react';
import { MockComment } from '../lib/types';
import { MessageSquare } from 'lucide-react';

interface AudienceChatProps {
  activeSpeakerName: string;
  isDebating: boolean;
}

const SPEC_USERNAMES = [
  'pixel_wizard', 'cyber_samurai', 'gemini_enjoyer', 'ts_master', 'elon_fanboy', 
  'design_guru', 'philosophia', 'cook_master', 'ramsay_apprentice', 'swiftie_99',
  'beast_sub', 'hacker_news_mod', 'tech_investor', 'ai_referee', 'gpt_bot'
];

const SPEC_AVATARS = [
  'https://api.dicebear.com/7.x/bottts/svg?seed=1',
  'https://api.dicebear.com/7.x/bottts/svg?seed=2',
  'https://api.dicebear.com/7.x/bottts/svg?seed=3',
  'https://api.dicebear.com/7.x/bottts/svg?seed=4',
  'https://api.dicebear.com/7.x/bottts/svg?seed=5',
  'https://api.dicebear.com/7.x/bottts/svg?seed=6',
];

const REACTION_TEMPLATES = [
  "OH MY GOD HE COOKED!!! 🔥🔥🔥",
  "Wait, that actually makes a lot of sense.",
  "Massive L argument honestly 💀",
  "Is anyone else streaming this live??",
  "Fact check inbound in 3... 2... 1...",
  "Absolute savagery, I love this style",
  "LMAO, this debate is going viral on X tomorrow",
  "Gemini cooked with this prompt architecture 🤯",
  "Steve Jobs reality distortion field is working on me",
  "Socrates is making me question my entire existence",
  "Gordon is about to throw a plate watch out!",
  "Who is winning this? Vote now!",
  "Chat is this real??",
  "W debate arena concept",
  "10/10 roasts tonight"
];

export default function AudienceChat({ activeSpeakerName, isDebating }: AudienceChatProps) {
  const [comments, setComments] = useState<MockComment[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Seed initial comments
    const initial: MockComment[] = [];
    for (let i = 0; i < 6; i++) {
      initial.push({
        id: `init-${i}`,
        username: SPEC_USERNAMES[Math.floor(Math.random() * SPEC_USERNAMES.length)],
        avatar: SPEC_AVATARS[Math.floor(Math.random() * SPEC_AVATARS.length)],
        text: REACTION_TEMPLATES[Math.floor(Math.random() * REACTION_TEMPLATES.length)],
        timestamp: Date.now() - (6 - i) * 5000,
      });
    }
    setComments(initial);
  }, []);

  useEffect(() => {
    if (!isDebating) return;

    const interval = setInterval(() => {
      const isReactingToSpeaker = Math.random() > 0.4;
      let text = '';
      if (isReactingToSpeaker && activeSpeakerName) {
        const reactions = [
          `${activeSpeakerName} is cooking! 🧑‍🍳`,
          `Wait, ${activeSpeakerName} just destroyed them!`,
          `Did ${activeSpeakerName} really say that? LMAO`,
          `W response from ${activeSpeakerName}!`,
          `Unbelievable logic from ${activeSpeakerName}`,
          `Bruh, ${activeSpeakerName} is taking no prisoners 💀`,
        ];
        text = reactions[Math.floor(Math.random() * reactions.length)];
      } else {
        text = REACTION_TEMPLATES[Math.floor(Math.random() * REACTION_TEMPLATES.length)];
      }

      const newComment: MockComment = {
        id: `chat-${Date.now()}`,
        username: SPEC_USERNAMES[Math.floor(Math.random() * SPEC_USERNAMES.length)],
        avatar: SPEC_AVATARS[Math.floor(Math.random() * SPEC_AVATARS.length)],
        text,
        timestamp: Date.now(),
      };

      setComments((prev) => [...prev.slice(-30), newComment]);
    }, 4000);

    return () => clearInterval(interval);
  }, [activeSpeakerName, isDebating]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [comments]);

  return (
    <div className="w-full glass-panel border border-white/10 rounded-2xl p-4 flex flex-col h-[280px]">
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/5">
        <MessageSquare size={16} className="text-cyber-purple glow-text-purple" />
        <h3 className="text-xs font-bold tracking-widest uppercase text-gray-200">
          Live Arena Chat
        </h3>
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse ml-auto" />
        <span className="text-[10px] font-mono text-emerald-400">LIVE</span>
      </div>

      {/* Message Area */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-3 pr-1 scrollbar-thin scrollbar-thumb-purple-900/40 scrollbar-track-transparent"
      >
        {comments.map((comment) => (
          <div key={comment.id} className="flex items-start gap-2.5 text-xs animate-[fadeIn_0.2s_ease-out]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={comment.avatar}
              alt=""
              className="w-6 h-6 rounded-full bg-gray-900 border border-white/10"
            />
            <div className="flex-1 bg-white/2 hover:bg-white/5 p-2 rounded-xl transition-colors duration-150">
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="font-bold text-cyber-blue font-mono">{comment.username}</span>
                <span className="text-[9px] text-gray-500">
                  {new Date(comment.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                </span>
              </div>
              <p className="text-gray-300 font-sans tracking-wide leading-relaxed">{comment.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
