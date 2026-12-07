# TaskPilot - Task Management App

Full-stack app: React (Vite) + Framer Motion, Node + Express + MongoDB, JWT auth.

## Setup
### Server
cd server
npm install
copy .env.example to .env and fill MONGO_URI + JWT_SECRET
npm run dev   (http://localhost:5000)

### Client
cd client
npm install
npm run dev   (http://localhost:5173)

For deployment set VITE_API_URL in client to your backend URL + /api
