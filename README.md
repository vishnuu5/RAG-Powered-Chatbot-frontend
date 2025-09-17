# RAG Chatbot Frontend

React + Vite UI for the RAG chatbot. Connects to the backend for chat, session management, and streaming.

## Tech Stack

- React (Vite)
- Axios, Socket.IO client
- ReactMarkdown
- SCSS
- lucide-react (icons)

## Project Deployment
**View Project**
[view Demo project](https://rag-powered-chatbot-frontend-m5jbzw8kx.vercel.app)


### Clone the Repository

```bash
git clone https://github.com/vishnuu5/RAG-Powered-Chatbot-frontend.git
cd rag-chatbot
```

## Environment Variables

Create a `.env` at the project root:

```bash
VITE_API_URL=http://localhost:3000
```

When deployed to Vercel, set `VITE_API_URL` to your Render backend URL.

## Install & Run (Local)

```bash
npm install
npm run dev
```

Dev server runs at http://localhost:5173

## Build

```bash
npm run build
```

Outputs to `dist/`.

## Features

- Chat UI with message history and sources
- Session controls (new session, clear session)
- Socket.IO connection status
- Loading and error states

## Deployment (Vercel)

- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Environment Variables: set `VITE_API_URL=https://your-backend.onrender.com`

## Notes

- API client reads `VITE_API_URL` in `src/services/api.js`.
- Socket client uses the same base URL via `SocketContext.jsx`.
- SCSS variables loaded via `@use` in `src/styles/index.scss`.
