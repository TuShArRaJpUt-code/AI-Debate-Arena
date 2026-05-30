import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { AIPersonality, SpeechRound, JudgeVerdict, ShareCardData } from '../../../lib/types';

// Pre-scripted Mock Generator for offline/mock operations
function generateMockDebate(topic: string, personalityA: AIPersonality, personalityB: AIPersonality, style: string) {
  const isRap = style === 'rap-battle';
  const isRoast = style === 'startup-roast';
console.log(process.env.GEMINI_API_KEY)
  const round1A = isRap 
    ? `Yo, listen up! I'm here to lay down the code, / While you're stuck in legacy mode! / ${personalityA.name} in the house, ready to design, / A product so perfect, it'll blow your mind!`
    : isRoast
    ? `Let's talk about your valuation. It's built on hopium and vibes. Your burn rate is higher than a rocket launch, and your product is basically a wrapper around a spreadsheet. Absolutely ridiculous.`
    : `This topic, "${topic}", is about the future, and frankly, my opponent is living in the past. We need vision, simplification, and a product that makes people feel alive. Not a collection of bloated, legacy features.`;

  const round1B = isRap
    ? `You talk about design, but where is the tech? / Your server is down, your database is a wreck! / I'm ${personalityB.name}, building the core, / While you're selling boxes at a retail store!`
    : isRoast
    ? `Oh, please. Your design is just rounded corners and a premium price tag. Meanwhile, we're building actual infrastructure that scales to Mars. Your pitch deck is 90% slides and 10% substance.`
    : `Vision is great, but physics and first principles dictate reality. My opponent wants to sell you a dream, but I want to build the rockets that take us there. Let's look at the actual numbers and physics.`;

  const round2A = isRap
    ? `Rockets and physics? Man, you're building a dome, / But people need something to feel at home! / Your UI is ugly, your CLI is slow, / No wonder your metrics are starting to low!`
    : `My opponent is talking about rockets, but can't even design a keycard reader that works. First principles are useless if the user experience makes people want to throw their devices out the window.`;

  const round2B = isRap
    ? `UI is easy, coding is tough, / Your marketing hype is never enough! / I'm writing the code that automates the code, / While you're polishing slides in presentation mode!`
    : `A keycard reader? We are trying to make humanity multi-planetary. Worrying about rounded corners is like organizing deck chairs on the Titanic. Focus on what actually matters: survival and automation.`;

  const round3A = `Let's make one thing clear: details matter. The aesthetic is the product. When you ignore design, you ignore the user. My opponent is trying to build a giant monument, but forgets that humans have to live in it.`;
  const round3B = `Engineering scales. Good design is a consequence of good engineering, not the other way around. If the structure collapses, it doesn't matter what color it was painted. First principles win.`;

  const round4A = `In conclusion, the future belongs to those who believe in simplicity and human emotion. This debate has proven that my opponent knows how to build machines, but has no idea how to talk to human beings.`;
  const round4B = `In the end, optimization and engineering truth will always outlast marketing aesthetics. If we live in a simulation, the underlying math matters more than the UI. Choose progress, not polish.`;

  const scoreA = Math.floor(Math.random() * 3) + 7; // 7-9
  const scoreB = Math.floor(Math.random() * 3) + 7; // 7-9
  const winner = scoreA >= scoreB ? personalityA : personalityB;

  const rounds: SpeechRound[] = [
    {
      speakerId: personalityA.id,
      speakerName: personalityA.name,
      role: 'A',
      content: round1A,
      stageName: 'Opening',
      memeMoment: isRoast ? "Cooked the pitch deck 😭" : "Visionary drop ⚡",
      factCheck: {
        statement: isRoast ? "burn rate is higher than a rocket launch" : "my opponent is living in the past",
        verdict: 'EXAGGERATION',
        explanation: "A colorful metaphor, but rocket launches require millions of gallons of liquid oxygen, far exceeding standard startup burn rates."
      }
    },
    {
      speakerId: personalityB.id,
      speakerName: personalityB.name,
      role: 'B',
      content: round1B,
      stageName: 'Opening',
      memeMoment: "Rockets go brrrr 🚀",
      factCheck: {
        statement: "we're building actual infrastructure that scales to Mars",
        verdict: 'MISLEADING',
        explanation: "While SpaceX aims for Martian transport, current infrastructure is limited to Earth orbits and Moon lunar missions."
      }
    },
    {
      speakerId: personalityA.id,
      speakerName: personalityA.name,
      role: 'A',
      content: round2A,
      stageName: 'Rebuttal',
      memeMoment: "Ugly UI callout 💀",
      factCheck: null
    },
    {
      speakerId: personalityB.id,
      speakerName: personalityB.name,
      role: 'B',
      content: round2B,
      stageName: 'Rebuttal',
      memeMoment: "Slides vs Code roast 😂",
      factCheck: {
        statement: "coding is tough, UI is easy",
        verdict: 'FALLACY',
        explanation: "This is a false dichotomy. Both front-end user experience and backend system scaling present complex, independent engineering challenges."
      }
    },
    {
      speakerId: personalityA.id,
      speakerName: personalityA.name,
      role: 'A',
      content: round3A,
      stageName: 'Counterattack',
      memeMoment: null,
      factCheck: null
    },
    {
      speakerId: personalityB.id,
      speakerName: personalityB.name,
      role: 'B',
      content: round3B,
      stageName: 'Counterattack',
      memeMoment: "First principles mic drop 🎤",
      factCheck: null
    },
    {
      speakerId: personalityA.id,
      speakerName: personalityA.name,
      role: 'A',
      content: round4A,
      stageName: 'Final',
      memeMoment: "Aesthetics drop 🍎",
      factCheck: null
    },
    {
      speakerId: personalityB.id,
      speakerName: personalityB.name,
      role: 'B',
      content: round4B,
      stageName: 'Final',
      memeMoment: "Simulation theory card 🧠",
      factCheck: null
    }
  ];

  const scores = {
    [personalityA.id]: {
      logic: scoreA,
      humor: Math.floor(Math.random() * 4) + 6,
      persuasiveness: scoreA - 1,
      creativity: Math.floor(Math.random() * 3) + 7,
      factualStrength: scoreA - 1,
      total: Number(((scoreA + scoreA - 1 + 8 + 7) / 4).toFixed(1))
    },
    [personalityB.id]: {
      logic: scoreB,
      humor: Math.floor(Math.random() * 4) + 6,
      persuasiveness: scoreB,
      creativity: Math.floor(Math.random() * 3) + 7,
      factualStrength: scoreB,
      total: Number(((scoreB + scoreB + 8 + 8) / 4).toFixed(1))
    }
  };

  const judge: JudgeVerdict = {
    winnerId: winner.id,
    winnerName: winner.name,
    scores,
    commentary: `The debate on "${topic}" was extremely tight. ${personalityA.name} brought incredible rhetorical flair, emphasizing human emotion and design. However, ${personalityB.name} countered with powerful appeals to physics, first principles, and scaling logic. Ultimately, ${winner.name} edged out the competition with slightly superior factual consistency and memorable rebuttals.`,
    memeSummary: `${personalityA.name} called opponent's UI ugly while ${personalityB.name} claimed they live in a simulation anyway.`
  };

  const shareCard: ShareCardData = {
    bestQuote: winner.id === personalityA.id ? "Aesthetic is the product. Everything else is just a background noise." : "We live in a simulation, the math dictates your existence.",
    bestQuoteSpeaker: winner.name,
    memeMomentText: isRoast ? "Burn rate roast of the century" : "Rockets go brrrr 🚀"
  };

  return { rounds, judge, shareCard };
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { topic, personalityA, personalityB, style } = body as {
      topic: string;
      personalityA: AIPersonality;
      personalityB: AIPersonality;
      style: string;
    };

    if (!topic || !personalityA || !personalityB || !style) {
      return NextResponse.json({ error: 'Missing parameters' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      console.warn('GEMINI_API_KEY missing in environment variables. Falling back to pre-scripted Mock Debate.');
      const mockResult = generateMockDebate(topic, personalityA, personalityB, style);
      return NextResponse.json({ ...mockResult, isMock: true });
    }

    // Initialize Google Gemini API
    const genAI = new GoogleGenerativeAI(apiKey);
    
    // Using gemini-2.5-flash or gemini-2.5-pro for advanced prompting and structured JSON schema
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
    });

    const systemPrompt = `You are a cinematic AI debate manager. You are staging an intense, esports-themed debate between two iconic personas:
Speaker A: "${personalityA.name}" (Description: ${personalityA.description}. Tone: ${personalityA.tone}. Strategy: ${personalityA.debateStrategy}. Aggression: ${personalityA.aggressionLevel}/10, Humor: ${personalityA.humorLevel}/10)
Speaker B: "${personalityB.name}" (Description: ${personalityB.description}. Tone: ${personalityB.tone}. Strategy: ${personalityB.debateStrategy}. Aggression: ${personalityB.aggressionLevel}/10, Humor: ${personalityB.humorLevel}/10)

Debate Topic: "${topic}"
Debate Style: "${style}"

Structure of Debate:
1. Opening Statement from Speaker A (Stage: 'Opening')
2. Opening Statement from Speaker B (Stage: 'Opening')
3. Rebuttal from Speaker A, directly reacting to B's opening (Stage: 'Rebuttal')
4. Rebuttal from Speaker B, directly reacting to A's rebuttal (Stage: 'Rebuttal')
5. Counterattack from Speaker A (Stage: 'Counterattack')
6. Counterattack from Speaker B (Stage: 'Counterattack')
7. Final Statement from Speaker A (Stage: 'Final')
8. Final Statement from Speaker B (Stage: 'Final')

Requirements:
1. Role Consistency: Speaker A must speak EXACTLY like ${personalityA.name} using their style, jargon, catchphrases, and emotional levels. Speaker B must speak EXACTLY like ${personalityB.name}.
2. Anti-Repetition: Make sure speakers do not repeat their arguments or catchphrases.
3. Fact-checking: At least one statement from each speaker's first 2 rounds must have a fact-check object identifying a fallacy, misleading claim, or exaggeration, with a funny correction explanation. Other rounds can have null factCheck.
4. Meme moment: Add a funny internet tag/label summarizing the funniest roast or meme line in that specific speech round.
5. AI Judge verdict: Evaluate who won, scoring both from 1 to 10 on: logic, humor, persuasiveness, creativity, and factual strength. Write a detailed, humorous commentary summarizing the victory.
6. Share Card: Provide the best quote, who said it, and a meme moment string.

Return ONLY a JSON object matching the JSON schema.`;

    const responseSchema = {
      type: "object",
      properties: {
        rounds: {
          type: "array",
          description: "Chronological speech rounds, exactly 8 items (A opening, B opening, A rebuttal, B rebuttal, A counter, B counter, A final, B final)",
          items: {
            type: "object",
            properties: {
              speakerId: { type: "string" },
              speakerName: { type: "string" },
              role: { type: "string", enum: ["A", "B"] },
              content: { type: "string", description: "Detailed speech content mimicking the speaker's style and matching the current debate stage." },
              stageName: { type: "string", enum: ["Opening", "Rebuttal", "Counterattack", "Final"] },
              memeMoment: { type: "string", nullable: true, description: "Humorous meme/roast label for this round, or null" },
              factCheck: {
                type: "object",
                nullable: true,
                properties: {
                  statement: { type: "string", description: "The exact quote/claim being fact-checked" },
                  verdict: { type: "string", enum: ["FACT", "FALLACY", "MISLEADING", "EXAGGERATION"] },
                  explanation: { type: "string", description: "Explanation of why the claim is a fallacy or exaggeration, written in an engaging style" }
                },
                required: ["statement", "verdict", "explanation"]
              }
            },
            required: ["speakerId", "speakerName", "role", "content", "stageName", "memeMoment", "factCheck"]
          }
        },
        judge: {
          type: "object",
          properties: {
            winnerId: { type: "string" },
            winnerName: { type: "string" },
            scores: {
  type: "object",
  properties: {
    speakerA: {
      type: "object",
      properties: {
        logic: { type: "integer" },
        humor: { type: "integer" },
        persuasiveness: { type: "integer" },
        creativity: { type: "integer" },
        factualStrength: { type: "integer" },
        total: { type: "number" }
      },
      required: [
        "logic",
        "humor",
        "persuasiveness",
        "creativity",
        "factualStrength",
        "total"
      ]
    },
    speakerB: {
      type: "object",
      properties: {
        logic: { type: "integer" },
        humor: { type: "integer" },
        persuasiveness: { type: "integer" },
        creativity: { type: "integer" },
        factualStrength: { type: "integer" },
        total: { type: "number" }
      },
      required: [
        "logic",
        "humor",
        "persuasiveness",
        "creativity",
        "factualStrength",
        "total"
      ]
    }
  },
  required: ["speakerA", "speakerB"]
},
            commentary: { type: "string", description: "Detailed breakdown explanation of the winner" },
            memeSummary: { type: "string", description: "Funny highlight summary of the roasts" }
          },
          required: ["winnerId", "winnerName", "scores", "commentary", "memeSummary"]
        },
        shareCard: {
          type: "object",
          properties: {
            bestQuote: { type: "string" },
            bestQuoteSpeaker: { type: "string" },
            memeMomentText: { type: "string" }
          },
          required: ["bestQuote", "bestQuoteSpeaker", "memeMomentText"]
        }
      },
      required: ["rounds", "judge", "shareCard"]
    };

    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: systemPrompt }] }],
      generationConfig: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema as any,
        temperature: 0.8,
      }
    });

    const responseText = result.response.text();
    const debateData = JSON.parse(responseText);

    return NextResponse.json({ ...debateData, isMock: false });
  } catch (error: any) {
    console.error('Error generating debate from Gemini:', error);
    return NextResponse.json({ error: 'Failed to generate debate from Gemini API', details: error.message }, { status: 500 });
  }
}
