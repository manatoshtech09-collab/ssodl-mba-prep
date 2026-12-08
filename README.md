# SSODL MBA Study Companion

**AI-powered interactive study companion for Symbiosis SSODL MBA coursework**

Built with **React 19 • TypeScript • Vite 6 • Google Gemini AI • Tailwind CSS**

---

## What It Does

An interactive AI tutor covering the 2-semester MBA curriculum (14 subjects) with real-time, web-grounded learning. It combines a structured syllabus with a conversational AI professor powered by Google Gemini, providing contextual explanations with citations, concept diagrams, and educational visuals.

### Key Features

- **AI Classroom** — Stateful chat with a Gemini-powered professor persona covering Modules 1–9, with streaming responses and real-time grounding via Google Search.
- **Structured Curriculum** — Full 2-semester syllabus (Operations, Finance, HR, Strategy, Marketing, Analytics) with expandable topics launching context-aware tutoring sessions.
- **Module Artifacts** — Quick-reference study cards (7 Wastes of Lean, financial formulas, etc.) for exam preparation.
- **Synergy Lab** — Cross-subject comparison tool with AI-generated analysis connecting concepts across disciplines.
- **Concept Visualizations** — AI-generated academic diagrams and educational animations.
- **Dashboard** — Exam pattern breakdown and semester roadmap at a glance.

## Tech Stack

| Layer | Technology |
|---|---|
| **Language** | TypeScript 5.8 |
| **UI Framework** | React 19 |
| **Bundler** | Vite 6 |
| **Styling** | Tailwind CSS |
| **Icons** | lucide-react |
| **Charts** | Recharts |
| **AI / LLM** | Google Gemini (`gemini-3-pro-preview`, `gemini-3-flash-preview`, `gemini-3-pro-image-preview`, `veo-3.1`) |

## Run Locally

**Prerequisites:** Node.js 20+

```bash
git clone https://github.com/manatoshtech09-collab/ssodl-mba-prep.git
cd ssodl-mba-prep
npm install

# Configure your own Gemini API key locally (never commit .env*)
echo "GEMINI_API_KEY=your_key_here" > .env.local

npm run dev
```

## Project Structure

```text
├── index.html              # Entry HTML (Tailwind CDN, Inter font)
├── index.tsx               # React root
├── App.tsx                 # Main SPA controller
├── types.ts                # TypeScript interfaces (Subject, Semester, Message)
├── curriculum.ts           # Full 2-semester MBA syllabus data (14 subjects)
├── components/
│   └── Navbar.tsx          # Persistent navigation bar
├── pages/
│   ├── Home.tsx            # Dashboard with exam patterns and semester overview
│   ├── Programs.tsx        # Expandable curriculum browser
│   └── Tutor.tsx           # AI classroom (chat, artifacts, synergy lab)
├── services/
│   └── geminiService.ts    # Google Gemini API abstraction layer
├── vite.config.ts          # Vite build configuration
└── tsconfig.json           # TypeScript configuration
```

## Author

**Manatosh Maiti** — Trust & Safety & Platform Integrity Leader | MBA in Business Analytics (Symbiosis SSODL)

- [Portfolio](https://manatoshtech09-collab.github.io/)
- [LinkedIn](https://linkedin.com/in/manatoshmaiti)
- [Email](mailto:manatoshtech09@gmail.com)
