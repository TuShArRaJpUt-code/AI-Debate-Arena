export interface AIPersonality {
  id: string;
  name: string;
  avatar: string; // Emoji or image URL
  speakingStyle: string;
  tone: string;
  debateStrategy: string;
  memory: string;
  emotionalBehavior: string;
  humorLevel: number; // 1-10
  aggressionLevel: number; // 1-10
  description: string;
  avatarColor: string; // CSS color string (neon blue, purple, etc.)
  borderColor: string;
}

export interface FactCheck {
  statement: string;
  verdict: 'FACT' | 'FALLACY' | 'MISLEADING' | 'EXAGGERATION';
  explanation: string;
}

export interface SpeechRound {
  speakerId: string;
  speakerName: string;
  role: 'A' | 'B';
  content: string;
  stageName: 'Opening' | 'Rebuttal' | 'Counterattack' | 'Final';
  memeMoment: string | null;
  factCheck: FactCheck | null;
}

export interface JudgeVerdict {
  winnerId: string;
  winnerName: string;
  scores: {
    [personalityId: string]: {
      logic: number; // 1-10
      humor: number; // 1-10
      persuasiveness: number; // 1-10
      creativity: number; // 1-10
      factualStrength: number; // 1-10
      total: number; // Average or sum
    }
  };
  commentary: string;
  memeSummary: string;
}

export interface MockComment {
  id: string;
  username: string;
  avatar: string;
  text: string;
  timestamp: number;
}

export interface ShareCardData {
  winnerPosterUrl?: string;
  bestQuote: string;
  bestQuoteSpeaker: string;
  memeMomentText: string;
}

export interface Debate {
  id: string;
  topic: string;
  personalityA: AIPersonality;
  personalityB: AIPersonality;
  style: string; // Debate style (Philosophical, Rap Battle, Startup Roast, etc.)
  rounds: SpeechRound[];
  judge: JudgeVerdict | null;
  votes: {
    A: number;
    B: number;
  };
  spectators: number;
  createdAt: number;
  status: 'pending' | 'active' | 'completed';
  shareCard: ShareCardData | null;
}
