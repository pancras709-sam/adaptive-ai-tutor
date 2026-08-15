# AI Tutor – Personalized Learning Assistant

A minimal, polished AI Tutor web application designed to help users learn programming through an AI tutor that dynamically adapts explanations and practice questions according to their selected skill level (**Beginner**, **Intermediate**, or **Advanced**).

---

## Overview

Traditional online courses follow a rigid one-size-fits-all model. **AI Tutor** acts as a patient, personalized learning companion that adjusts teaching tone, depth, analogies, and assessment difficulty to match each student's current proficiency level.

Supported Curriculums:
- **Java + DSA**: 29 structured topics across Java Fundamentals, Core Java (OOP & Collections), and DSA.
- **Python**: 23 structured topics across Python Fundamentals, Python Core, and Basic DSA.

---

## Features

- **Personalized Learning**: Dynamically tailors explanations for **Beginner** (simple language, intuitive analogies, small examples), **Intermediate** (practical design patterns, interview concepts), and **Advanced** (internals, Big-O time & space complexity, edge cases).
- **Structured AI Explanations**: Systematically structures responses into **Concept**, **Example**, **Code Snippet**, **How It Works**, and a **Quick Check**.
- **Interactive Practice Quizzes**: Topic-specific assessments generating Multiple Choice (MCQ), True/False, Short Answer, and Coding Challenges with hints and hidden solution reveals.
- **Local Progress Tracking**: Seamlessly tracks completed topics, quiz performance metrics, and current roadmap state in `localStorage` without requiring user accounts or passwords.
- **Token-Optimized Server Architecture**: Only transmits relevant topic context and minimal chat history, keeping API latency and token consumption minimal.
- **Zero-Friction Onboarding**: Start learning immediately with zero logins, authentication hurdles, or paywalls.

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS
- **Backend / API**: Express 4, Node.js (`tsx` / `esbuild`)
- **AI Engine**: Google Gemini API (`@google/genai`, model: `gemini-3.7-flash`)
- **Icons & Markdown**: `lucide-react`, `react-markdown`
- **Build Tool**: Vite

---

## Architecture

The application follows a clean full-stack architecture with clear separation of concerns:

```
┌─────────────────────────────────────────────────────────────┐
│                    React Client (SPA)                       │
│  - LandingPage / LevelSelectPage / CourseSelectPage         │
│  - DashboardPage / TutorPage / PracticePage / ProgressPage  │
│  - useProgress hook (localStorage state synchronization)    │
└──────────────────────────────┬──────────────────────────────┘
                               │ Client API Service (aiService.ts)
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                   Express Server (server.ts)                │
│  - POST /api/tutor/chat       (Level-tailored explanations) │
│  - POST /api/practice/generate (Structured quiz generation) │
│  - GET  /api/health            (Service health check)       │
└──────────────────────────────┬──────────────────────────────┘
                               │ Server-side @google/genai SDK
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                 Google Gemini 3.7 Flash API                 │
└─────────────────────────────────────────────────────────────┘
```

---

## How It Works

1. **Level Selection**: The learner specifies their skill level (*Beginner*, *Intermediate*, *Advanced*), creating a tailored system prompt profile.
2. **Course Selection**: The learner chooses between *Java + DSA* and *Python*.
3. **Structured Learning**: In the AI Tutor chat, the student can explore topics sequentially or ask custom questions. The backend injects the topic description, level constraints, and pedagogical guidelines into Gemini.
4. **Practice & Validation**: The Practice tab queries Gemini to produce 4 distinct question formats matching the topic and difficulty level.
5. **Progress & Analytics**: Scores and completion checkpoints are automatically recorded in `localStorage`.

---

## Project Structure

```
├── data/
│   ├── courses.ts          # Course catalog and lookup utilities
│   ├── java.ts             # Java + DSA curriculum (29 topics)
│   └── python.ts           # Python curriculum (23 topics)
├── src/
│   ├── components/
│   │   ├── CodeBlock.tsx    # Code snippet display with copy button
│   │   ├── CourseCard.tsx   # Course selection card
│   │   ├── LevelCard.tsx    # Beginner/Intermediate/Advanced card
│   │   ├── Navbar.tsx       # Responsive header with level/course badges
│   │   ├── ProgressBar.tsx  # Dynamic progress indicator
│   │   ├── QuizCard.tsx     # Multi-format quiz question handler
│   │   ├── TopicCard.tsx    # Curriculum topic item
│   │   └── TutorChat.tsx    # Interactive chat-style learning interface
│   ├── hooks/
│   │   └── useProgress.ts   # LocalStorage state management hook
│   ├── pages/
│   │   ├── CourseSelectPage.tsx # Course picker
│   │   ├── DashboardPage.tsx    # Course overview & module checklist
│   │   ├── LandingPage.tsx      # Clean portfolio landing screen
│   │   ├── LevelSelectPage.tsx  # Skill level onboarding
│   │   ├── PracticePage.tsx     # AI assessment solver
│   │   ├── ProgressPage.tsx     # Analytics and milestone metrics
│   │   └── TutorPage.tsx        # Dedicated AI Tutor learning screen
│   ├── services/
│   │   └── aiService.ts     # Client AI service & error handler
│   ├── types/
│   │   └── index.ts         # Global TypeScript interfaces & types
│   ├── App.tsx              # Root application component
│   ├── index.css            # Tailwind styling entry point
│   └── main.tsx             # React entry point
├── .env.example             # Documented environment variables
├── metadata.json            # AI Studio application metadata
├── package.json             # Scripts & dependencies
├── server.ts                # Express backend server with Gemini integration
├── tsconfig.json            # TypeScript configuration
└── vite.config.ts           # Vite configuration
```

---

## Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/your-username/ai-tutor.git
cd ai-tutor
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Copy `.env.example` to `.env` and provide your Gemini API key:
```bash
cp .env.example .env
```
Edit `.env`:
```env
GEMINI_API_KEY="your_actual_gemini_api_key_here"
```

### 4. Run the development server
```bash
npm run dev
```
Open your browser at `http://localhost:3000`.

### 5. Build for production
```bash
npm run build
npm start
```

---

## Environment Variables

| Variable | Description | Required |
| :--- | :--- | :--- |
| `GEMINI_API_KEY` | Google Gemini API Key used by the Express backend for AI tutor responses and quiz generation. | Yes |

*Note: The API key is securely accessed exclusively on the server side in `server.ts` and is never exposed to the client bundle.*

---

## Future Improvements

- Additional curriculums: SQL, Web Development, Machine Learning, and System Design.
- Interactive code execution sandbox (WebAssembly / Pyodide / Judge0).
- Flashcards mode for rapid memory retention.
- Exportable study summary sheets (PDF / Markdown).
- Spaced repetition algorithm for targeted review of weak quiz areas.

---

## License

MIT License
