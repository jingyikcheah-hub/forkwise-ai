# Forkwise AI - Decision Simulation Platform

Forkwise AI is a life and career decision simulator built for students and early-career builders. Instead of giving generic advice or pros/cons lists, Forkwise AI uses structured trade-off scoring, assumption-based simulation, and human-in-the-loop verification to help users make informed choices before committing to a path.

## Hackathon Information
**Hackathon:** USAII Global AI Hackathon 2026
**Track:** Undergraduate Productivity Track — Direction A: Life Decision Simulator

## Project Overview
"Big decisions should not feel like guessing."
Forkwise AI allows users to input their messy thoughts, constraints, and fears regarding a life or career decision. The system extracts structured options, identifies hidden risks (like deadline collisions or burnout), and simulates 30/60/90-day outcomes. Finally, it recommends a low-risk, reversible 7-day experiment to gather evidence before fully committing.

## How to Run Frontend
This project is built using React, Vite, and Tailwind CSS.
```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

## Environment Variables
Create a `.env` file in the root directory. Use `.env.example` as a template.
```env
# Choose between: mock | gemini | openai
AI_PROVIDER=mock

# Required if AI_PROVIDER is not mock
GEMINI_API_KEY=your_gemini_api_key_here
OPENAI_API_KEY=your_openai_api_key_here
```

## How to Run Backend (Optional/Future)
Currently, the application runs primarily as a frontend prototype using a deterministic mock AI service for demo reliability. 
In the future, a FastAPI backend can be integrated:
1. `POST /api/simulate-decision`
2. The frontend sends the user's messy decision text.
3. The backend proxy securely calls the Gemini or OpenAI API to extract the structured JSON.

## AI Architecture
The system follows a strict structured pipeline:
1. **User Decision Input**: Natural language dumping of the dilemma.
2. **Option & Constraint Extraction**: LLM parses the input into predefined structural schema.
3. **Human Assumption Verification**: The AI highlights what it doesn't know and asks the user to confirm/edit.
4. **Structured Trade-off Scoring**: Options are scored on ROI, learning value, stress, etc.
5. **30/60/90-Day Simulation**: Probabilistic forecasting of consequences.
6. **Risk & Reversibility Analysis**: Surfacing hidden failure modes.
7. **Low-Risk First Experiment**: Recommends a 7-day test instead of a final decision.

## Human-in-the-Loop Design
The AI is not allowed to make decisions in isolation. Uncertain variables (e.g., "Actual weekly hours required for the part-time job") are flagged in the UI for the user to explicitly verify or correct before trusting the simulation results.

## Responsible AI Guardrails
- **No Final Decisions**: The AI explicitly states it is a "decision-support simulator" and does not make final life, career, medical, legal, or financial decisions.
- **Uncertainty Highlighting**: Predictions use probabilistic language (e.g., "may improve", "possible"). Outcomes are never assured.
- **Failure Mode Disclosure**: Users are warned that the AI might misread deadlines or overestimate available energy.

## Tools & Data Disclosure
- **AI-Assisted Development**: Built with assistance from AI coding agents (Gemini 3.1 Pro) using standard Vite/React scaffolding.
- **UI Reference**: Visual design and layouts were inspired by and adapted from the provided Google Stitch UI exports.
- **Synthetic Data**: The demo scenario data is synthetically generated to model a realistic student dilemma.
- **Mock AI Fallback**: The core MVP relies on deterministic mock JSON to ensure 100% reliability during demo presentations without relying on live API calls.

## Known Limitations
- The current MVP uses a pre-filled deterministic scenario (`demoDecision.ts`) for immediate demoability.
- True dynamic AI generation requires connecting the `simulateDecision` service to a live backend (FastAPI).
- LocalStorage is used for simple state persistence across routes instead of a full database.
