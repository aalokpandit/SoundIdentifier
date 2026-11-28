# SoundIdentifier 🦁

Local-first multi-modal AI proof-of-concept (POC) web app that records a human-imitated animal sound in the browser, sends it to a Next.js API route calling Google Gemini, and displays the identified animal, a short description, and search links for real animal audio.

> **Status:** Local POC only — not deployed to production.

## Project Structure

```text
SoundIdentifier/
├── README.md
├── Requirements.md                 # Original POC goals and feature backlog
├── .gitignore
├── .github/
│   └── dependabot.yml              # Weekly npm security updates (/sound-identifier-web, limit 0)
└── sound-identifier-web/           # Actual Next.js application root
    ├── package.json
    ├── next.config.ts              # Enables reactCompiler: true
    ├── postcss.config.mjs          # @tailwindcss/postcss for Tailwind v4
    ├── tsconfig.json
    ├── eslint.config.mjs           # ESLint v9 flat config (next/core-web-vitals + typescript)
    ├── test-models.js              # Standalone CJS script to list available Gemini models
    ├── app/
    │   ├── layout.tsx              # Root layout (Geist fonts, default Create Next App metadata)
    │   ├── globals.css             # Tailwind v4 @import + Arial body override
    │   ├── page.tsx                # Recording UI, results card, Freesound & YouTube search links
    │   └── api/identify/route.ts   # POST FormData ('audio') -> Gemini flash model -> JSON
    ├── components/
    │   └── AudioRecorder.tsx       # MediaRecorder capture (auto-submits on stop)
    └── public/                     # Default create-next-app SVG assets
```

## Actual Flow & Features

- **Record & Auto-Submit (`components/AudioRecorder.tsx`):** Uses browser `navigator.mediaDevices.getUserMedia` + `MediaRecorder` to capture audio and immediately submits the clip when recording stops (there is no waveform, recording timer, or pre-submit audio preview).
- **AI Identification (`app/api/identify/route.ts`):** `POST /api/identify` accepts `multipart/form-data` with an `audio` `Blob`, base64-encodes it inline, and calls Google Gemini (`gemini-flash-latest`) via `@google/generative-ai`. Returns `200` `{ name, description, searchQuery }` or `{ error }` (`400` missing audio; `500` missing key / parse / upstream failure).
- **External Sound Search Links (`app/page.tsx`):** Instead of playing back or fetching real animal audio in-app, the result card renders external links (`target="_blank"`, `rel="noopener noreferrer"`) to **Freesound** and **YouTube** search results using `result.searchQuery`. *(Note: the UI footer still reads `"Powered by Google Gemini 1.5 Flash"` even though `route.ts` calls `gemini-flash-latest`.)*

## Tech Stack (Verified in `sound-identifier-web/`)

- **Framework:** Next.js `16.4.6` (`^16.4.5` in `package.json`, App Router, `reactCompiler: true` with `babel-plugin-react-compiler` `1.0.0`), React `19.2.3`, TypeScript `^5`
- **Styling:** Tailwind CSS `^4` (`@tailwindcss/postcss`, CSS-first `@import "tailwindcss";` and `@theme inline` in `app/globals.css`)
- **AI & Tooling:** `@google/generative-ai` `^0.24.1`, `dotenv` `^17.3.1` (used only by `test-models.js`), ESLint `^9`

## Setup & Commands

### Prerequisites
- Node.js `>= 20.9.0` (required by Next.js `16.x`) and `npm`
- A Google AI (Gemini) API key from [Google AI Studio](https://aistudio.google.com/)

### Local Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/aalokpandit/SoundIdentifier.git
   cd SoundIdentifier/sound-identifier-web
   ```

2. Create `sound-identifier-web/.env.local` manually (there is **no** `.env.example` in the repo):
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

3. Install dependencies and run commands from `c:\Projects\SoundIdentifier\sound-identifier-web`:
   ```bash
   npm install          # Install dependencies
   npm run dev          # Start local Next.js dev server (http://localhost:3000)
   npm run build        # Production build
   npm run start        # Start production server
   npm run lint         # Run ESLint
   node test-models.js  # List Gemini models via v1beta/models (must run from sound-identifier-web/)
   ```

## Implementation Notes & POC Caveats

- **Model Alias & Fragile JSON Parsing:** `route.ts` uses the rolling `gemini-flash-latest` alias and parses plain-text Gemini output by stripping ` ```json ` / ` ``` ` fences before `JSON.parse()` without structured output schemas (`responseMimeType` / `responseSchema`) or runtime field validation.
- **Browser Audio Codec Labeling:** `AudioRecorder.tsx` initializes `new MediaRecorder(stream)` with browser-default encoding but always constructs `new Blob(chunks, { type: 'audio/webm' })`. Browsers that record MP4/AAC (such as Safari) will mislabel the payload MIME type. Recording errors use `window.alert()`, active mic tracks are not cleaned up on unmount, and concurrent recordings are not disabled while loading.
- **Client Error Handling:** `app/page.tsx` throws a generic `Error('Failed to identify sound')` whenever `!response.ok` before parsing `response.json()`, masking specific `{ error }` messages from the API route.
- **`test-models.js` Quirk:** Must be run with CWD `sound-identifier-web/` because it calls `dotenv.config({ path: '.env.local' })` relative to the current directory (and passes the API key as a `?key=` query parameter).
- **Starter Boilerplate Leftovers:** `app/layout.tsx` retains default `"Create Next App"` metadata, `app/globals.css` sets `body { font-family: Arial, Helvetica, sans-serif; }`, and `public/` contains unused `create-next-app` SVGs.

## Security Notes (Before Any Public Deployment)

- `POST /api/identify` is currently an **unauthenticated** proxy with **no** rate limiting, **no** Origin/CSRF check, **no** upload byte-size cap (buffers entire audio into server RAM and base64-encodes it), and **no** `audio/*` MIME-type allowlist. Do not expose this route publicly without adding auth, rate limiting, and strict upload size/type validation.
- `.github/dependabot.yml` enables weekly npm security PRs (`open-pull-requests-limit: 0`) for `/sound-identifier-web`.

## Documentation
- [Requirements.md](./Requirements.md): Original POC goals and backlog (some items such as audio preview and in-app playback remain unimplemented).
