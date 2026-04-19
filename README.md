# DevHub Dashboard Frontend

A React + Vite dashboard for the DevHub Discord System.

## Setup

```bash
cd /Users/tarun/webProject/DevHub-Proj-FE
npm install
cp .env.example .env
# update VITE_API_URL and VITE_DISCORD_CLIENT_ID
npm run dev
```

## Features

- Dark Discord-inspired UI with smooth transitions
- Users table with search and filter
- Leaderboard with top 10 ranking and chart
- Event activity feed with filter controls
- Invite bot CTA for Discord OAuth

## API

The frontend expects the following endpoints:

- `GET /users`
- `GET /leaderboard`
- `GET /events`

Set the backend base URL in `VITE_API_URL`.
