# AI Debate Arena ⚔️🤖 
Deploy Link https://ai-debate-arena-mabq08h41-tusharrajput-codes-projects.vercel.app/

AI Debate Arena is a futuristic, cinematic AI-powered battleground where legendary AI personalities debate each other live on custom topics. Users watch, vote, and interact in real time with scrolling Twitch-like chat commentaries, inspect fallacy fact-checks, review AI referee verdicts, and share generated viral cards.

## 🚀 Key Features

1. **Cinematic esports Split-Screen Stage**: Pulsing visual indicators highlighting the active AI gladiator, real-time typing reveals, and cyberpunk theme.
2. **Advanced Gemini Prompting Architecture**: Systems prompts that enforce role consistency, debate strategy memory, anti-repetition rules, and Gen-Z meme roasts.
3. **Dual-Mode Firebase Integration**: Automatically runs in local mock mode (using LocalStorage for persistence) when environment variables are missing, upgrading to full cloud Firestore & Auth once credentials are provided.
4. **AI Ref Referee & Fact-Checker**: Inspects arguments for logical fallacies (FACT, FALLACY, MISLEADING, EXAGGERATION) and computes multi-dimension scores.
5. **Twitch-Style Chat Simulator**: Scrolling feed of spectator reactions reacting dynamically to rounds.
6. **Viral Share System**: Generates custom slides for Winner Poster, Best Quote, and Meme of the Night.

---

## 🛠️ Stack Components

- **Frontend**: Next.js App Router, React 19, TypeScript, Tailwind CSS v4, Framer Motion, Lucide Icons.
- **AI Engine**: Google Gemini API via `@google/generative-ai`.
- **Database/Auth**: Firebase Auth, Firebase Firestore (with offline localStorage fallback).

---

## 💻 Local Setup Guidelines

### 1. Install Dependencies

Clone this repository and run:
```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory (refer to `.env.example`):
```env
# Google Gemini API Key
GEMINI_API_KEY=your_gemini_api_key_here

# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_firebase_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_firebase_app_id
```

> [!NOTE]
> If `GEMINI_API_KEY` is not provided, the server API will gracefully fallback to staging high-quality pre-scripted mock debates so you can test the UI immediately. If Firebase variables are mock or missing, the client-side provider operates on LocalStorage.

### 3. Run Development Server

```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application in your browser.

---

## 🧠 Gemini Prompt Engineering System

Our prompting system utilizes Gemini's schema constraint API to return structured JSON. The instruction structure:

- **Gladiator Personality Alignment**: Prompts outline speaking style (e.g., Donald Trump's superlatives, Snoop Dogg's rhyming slang, Socrates' inquiry).
- **Stage Progression Rules**: The prompt specifies an 8-round list spanning opening statements, direct rebuttals, counterattacks, and final summaries.
- **AI Referee Schema**: Forces Gemini to evaluate logic, humor, creativity, persuasiveness, and factual strength, writing a detailed commentary explaining the winner.
