# SoundIdentifier - Requirements

## Overview
SoundIdentifier is a simple web application that identifies animals from human-imitated sounds using a multi-modal AI agent (Gemini). It also provides an educational component by playing back real animal sounds.

## Core Features
1.  **Audio Recording:**
    - A simple UI with a "Record" button to capture audio from the user's microphone.
    - Visual feedback (e.g., a waveform or timer) while recording.
    - Ability to stop recording and preview the audio before submitting.
2.  **Animal Identification:**
    - Send the recorded audio clip (along with a prompt) to the Gemini 1.5 API.
    - The prompt should ask the AI to guess the animal being imitated.
    - Display the identified animal's name and a brief description.
3.  **Educational Component:**
    - After identification, provide a way to listen to a *real* sound of that animal.
    - Use a public API (e.g., Freesound) or a reliable search-based approach to retrieve the real sound.
4.  **Local-First Development:**
    - Initial version should run locally.
    - Architecture should allow for future deployment to Azure (e.g., using Azure Static Web Apps with API functions).

## Technical Stack (Recommended)
- **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS.
- **AI Integration:** Google Gemini SDK (using `gemini-1.5-flash` or `gemini-1.5-pro` for audio-to-text/reasoning).
- **Audio Handling:** Native browser `MediaRecorder` API.
- **Styling:** Clean, modern, and accessible UI.

## Initial Implementation Tasks
1.  **Project Scaffolding:** Initialize a Next.js project with TypeScript and Tailwind CSS.
2.  **Audio Recorder Component:** Create a reusable component for recording and managing audio blobs.
3.  **Gemini API Integration:** Set up a server-side route (or Server Action) to handle audio uploads and communicate with the Gemini API.
4.  **Result Display:** Create a UI to show the AI's identification and the description.
5.  **Sound Playback (Educational):** Integrate a basic search or API call to retrieve a real animal sound.

## Backlog / Future Enhancements
- Save history of identified sounds.
- Multi-user support with authentication.
- Detailed educational facts about the identified animals.
- Fully automated Azure deployment pipeline.
