# Forkwise AI

Forkwise AI turns a difficult academic, career, or personal choice into an explainable comparison and a low-risk seven-day experiment.

Gemini can structure a free-form description into editable options, priorities, constraints, and unknowns. The user reviews that structure and supplies the ratings that require personal judgment. A separate deterministic engine then calculates the ranking, so Gemini never chooses the winner.

This package is configured for native Next.js deployment on Vercel.

## Product principles

- Plain-language guidance for non-technical users.
- Gemini assists with input structure, not the final verdict.
- Every AI-proposed choice can be reviewed and corrected.
- The same visible scoring rules are applied to every option.
- Uncertainty, assumptions, and possible change conditions are shown.
- Manual mode remains available if Gemini is not configured or unavailable.

## Technology

- Next.js 16 App Router, React 19, and TypeScript
- Google Gen AI SDK with schema-constrained Gemini output
- Zod validation at API and model boundaries
- Vitest unit tests
- Responsive CSS with accessible focus and reduced-motion states
- Browser-only draft persistence

## Architecture

```text
app/
  api/intake/route.ts    Gemini-assisted intake with manual fallback
  api/analyze/route.ts   Validated deterministic analysis endpoint
  api/health/route.ts    Operational health endpoint
  globals.css            Product design system
  layout.tsx             Metadata and application shell
  page.tsx               Route entry point
components/
  decision-app.tsx       Guided workflow and results experience
lib/
  decision-intake.ts     Intake schemas and safe Gemini-to-engine mapping
  decision.ts            Scoring, explanations, and plan generation
  gemini.ts              Server-side Gemini client and structured-output prompt
tests/
  decision-engine.test.ts
  decision-intake.test.ts
```

## Run locally

Requirements: Node.js 22 and npm.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

To activate Gemini-assisted intake, set a server-only API key in `.env.local`:

```env
GEMINI_API_KEY=your_api_key
GEMINI_MODEL=gemini-3.1-flash-lite
GEMINI_TIMEOUT_MS=12000
```

Never give the key a `NEXT_PUBLIC_` prefix and never commit `.env.local`.

Without a key, the application automatically opens the manual builder and the deterministic comparison remains fully usable.

## Quality checks

```bash
npm run lint
npm run test:unit
npm test
```

`npm test` runs the unit suite and creates a native Next.js production build.

## Push to GitHub

Create an empty GitHub repository, then run from this project directory:

```bash
git init -b main
git add -A
git commit -m "feat: launch production Forkwise AI"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

For later work, create a branch and merge it through a pull request:

```bash
git checkout -b feat/describe-the-change
git add -A
git commit -m "feat: describe the change"
git push -u origin feat/describe-the-change
```

## Deploy to Vercel

1. In Vercel, choose **Add New → Project** and import the GitHub repository.
2. Keep the detected framework as **Next.js** and the root directory as `.`.
3. Keep the default install and build commands.
4. Add these environment variables for Production and Preview:
   - `GEMINI_API_KEY`
   - `GEMINI_MODEL=gemini-3.1-flash-lite`
   - `GEMINI_TIMEOUT_MS=12000`
5. Select **Deploy**.

Every pull-request branch receives a preview deployment. Merging into the production branch triggers a production deployment. Environment-variable changes require a new deployment.

## API boundaries

### `POST /api/intake`

Accepts a 20–1,200 character decision description. Gemini extracts only structure explicitly supported by the user's words. It is instructed not to recommend, score, predict, or invent ratings. Output is constrained by a JSON schema and parsed again with Zod.

If Gemini is missing, unavailable, times out, or returns invalid output, the endpoint returns an editable manual draft with a user-facing notice.

### `POST /api/analyze`

Accepts two to four user-confirmed options, one to three priorities, weekly capacity, risk comfort, and five ratings per option. It returns ranked options, factor breakdowns, confidence, unknowns, change conditions, and a seven-day experiment.

The score is a structured comparison of the user's estimates—not a probability of success.

## Privacy and responsible use

- Drafts are stored in the current browser.
- When AI assistance is used, the description is sent through the server to Gemini for one-time structuring with `store: false`.
- Forkwise does not persist intake or analysis requests.
- The Gemini API key stays on the server.
- Forkwise should not be the sole basis for medical, legal, financial, or safety-critical decisions.

Before opening the service to high traffic, add rate limiting, request tracing with sensitive-field redaction, and usage/cost alerts.
