# SoundIdentifier 🦁

Identify animals from your imitated sounds using Google Gemini AI!

SoundIdentifier is a multi-modal AI application that analyzes human-imitated sounds to identify animals and provides an educational component by playing back real animal sounds.

## Project Structure

```text
SoundIdentifier/
├── sound-identifier-web/     # Next.js Frontend & API (App Router)
├── Requirements.md           # Core project requirements and roadmap
└── README.md                 # This file
```

## Features

- **Record Audio:** Use your microphone to imitate an animal sound directly in the browser.
- **AI Identification:** Google Gemini 1.5 Flash analyzes the audio to identify the animal.
- **Learn & Listen:** Get a fun description and listen to the real animal sound.
- **Local-First:** Designed for local development with an architecture ready for Azure deployment.

## Technologies Used

- **Frontend:** Next.js 14+ (App Router), TypeScript, Tailwind CSS.
- **AI Integration:** Google Generative AI SDK (`@google/generative-ai`) using `gemini-1.5-flash`.
- **Audio Handling:** Native browser `MediaRecorder` API.
- **Backend:** Next.js API Routes for secure communication with the Gemini API.

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- A Google AI (Gemini) API Key (Get one from [Google AI Studio](https://aistudio.google.com/))

### Local Development

1.  **Clone the repository:**
    ```bash
    git clone <your-repository-url>
    cd SoundIdentifier
    ```

2.  **Environment Setup:**
    Navigate to the web directory and create a `.env.local` file:
    ```bash
    cd sound-identifier-web
    cp .env.example .env.local
    ```
    Add your `GEMINI_API_KEY` to the `.env.local` file.

3.  **Install Dependencies:**
    ```bash
    npm install
    ```

4.  **Run the application:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Documentation
- [Requirements.md](./Requirements.md): Detailed project goals and roadmap.
