# SpeakAI

SpeakAI is a premium AI-powered communication platform designed to help users improve their public speaking, interviewing, and general communication skills.

## Features

- **AI-Powered Feedback**: Get real-time analysis of your speech, including filler word detection, sentiment analysis, and structural advice.
- **Diverse Scenarios**: Practice in various settings such as public speaking, job interviews, sales presentations, and more.
- **Voice Interaction**: Natural voice-based interaction with high-quality Text-to-Speech (TTS) for premium users.
- **Progress Tracking**: Visualize your improvement over time with detailed stats and streak calendars.
- **Premium Subscription**: Access advanced features like voice responses and detailed AI insights with a premium plan.

## Tech Stack

- **Frontend**: React, Tailwind CSS, Vite, Redux Toolkit
- **Backend**: Node.js, Express, MongoDB, Socket.io
- **AI Integration**: OpenAI (GPT-4, TTS-1, Whisper), Gemini API

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB
- OpenAI API Key or Gemini API Key

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/SpeakAI.git
   cd SpeakAI
   ```

2. Install dependencies for both frontend and backend:
   ```bash
   # Backend
   cd backend
   npm install

   # Frontend
   cd ../frontend
   npm install
   ```

3. Set up environment variables:
   - Create a `.env` file in the `backend` directory based on `.env.example`.
   - Create a `.env` file in the `frontend` directory based on `.env.example`.

4. Run the application:
   ```bash
   # From the root directory (using two terminals)
   
   # Terminal 1: Backend
   cd backend
   npm run dev

   # Terminal 2: Frontend
   cd frontend
   npm run dev
   ```

## License

This project is licensed under the MIT License.
