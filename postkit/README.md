# Postkit

Schedule, analyze, and grow your X (Twitter) presence — from a dashboard or a Telegram command.

## What is Postkit

Postkit is a full-stack SaaS tool for creators and brands who want to post consistently on X without the manual effort. You write your posts in batch, set the times, and Postkit handles the rest. It ships with a Telegram bot so you can queue tweets from your phone without opening a browser, and an analytics layer that shows you what's actually resonating.

## Features

- **Smart Scheduling** — queue posts days or weeks ahead; the server fires them automatically every minute
- **Telegram Bot** — schedule, view queue, check analytics, and cancel posts via `/schedule`, `/queue`, `/analytics`, `/cancel`
- **X OAuth 2.0 PKCE** — secure token-based connection; no password stored
- **Post Analytics** — per-post impressions, likes, retweets; daily 7-day chart
- **Follower Count** — live pull from the X API on every analytics fetch
- **Auto Repost** — clone a post to a new scheduled time (Pro/Business)
- **Plan Limits** — Free: 10 posts/month, Pro/Business: unlimited
- **Admin Panel** — manage users, change plans, create/publish blog posts, view revenue estimates
- **Blog CMS** — full markdown-based blog with draft/publish toggle managed from `/admin`
- **Docker + Fly.io ready** — separate client and server apps, deploy in minutes

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite 5, React Router v6, Recharts |
| Backend | Node.js 20, Express 4, node-cron |
| Database | MongoDB Atlas via Mongoose |
| Auth | JWT (jsonwebtoken) + X OAuth 2.0 PKCE (twitter-api-v2) |
| Telegram Bot | Telegraf |
| Time parsing | chrono-node |
| Containerization | Docker (multi-stage for client) |
| Hosting | Fly.io (two separate apps) |

## Project Structure

```
postkit/
├── client/                      # React + Vite frontend
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Landing.jsx      # Full marketing page with hero, features, how-it-works, testimonials
│   │   │   ├── Pricing.jsx      # 3-tier pricing with yearly toggle and FAQ accordion
│   │   │   ├── Blog.jsx         # Blog listing with category badges
│   │   │   ├── Docs.jsx         # Sidebar documentation with 7 sections
│   │   │   ├── About.jsx        # Founder story, values, team
│   │   │   ├── Dashboard.jsx    # Protected dashboard — stats, composer, queue, analytics
│   │   │   ├── Connect.jsx      # X OAuth connect page (handles ?tid= for Telegram linking)
│   │   │   └── Admin.jsx        # Admin panel — users, blog, stats (separate login)
│   │   ├── components/
│   │   │   ├── Navbar.jsx       # Sticky navbar with mobile hamburger
│   │   │   ├── Footer.jsx       # Links, logo, copyright
│   │   │   ├── StatsBar.jsx     # 4-stat row with loading skeletons
│   │   │   ├── PostComposer.jsx # Textarea, datetime picker, schedule button
│   │   │   ├── PostQueue.jsx    # Tabbed list (queued/posted/failed) with pagination
│   │   │   └── AnalyticsCard.jsx# Recharts bar chart + top post card
│   │   ├── App.jsx              # Router setup with protected /dashboard route
│   │   └── main.jsx             # React entry point with global styles
│   ├── index.html               # Nunito font, meta tags
│   ├── vite.config.js
│   ├── nginx.conf               # SPA fallback for Fly.io nginx container
│   ├── Dockerfile               # Multi-stage: Node build → nginx serve
│   └── fly.toml                 # Fly.io config (port 8080)
├── server/
│   ├── routes/
│   │   ├── auth.js              # GET /auth/x, GET /auth/x/callback, GET /auth/me
│   │   ├── posts.js             # POST /posts/schedule, GET /posts, DELETE /posts/:id, POST /posts/:id/repost
│   │   ├── analytics.js         # GET /analytics
│   │   └── admin.js             # Admin CRUD — users, stats, blog
│   ├── models/
│   │   ├── User.js              # xId, telegramId, plan, role, tokens
│   │   ├── ScheduledPost.js     # content, scheduledAt, status, impressions
│   │   └── BlogPost.js          # title, slug, category, content, published
│   ├── middleware/
│   │   └── auth.js              # JWT Bearer token verification
│   ├── bot/
│   │   └── index.js             # Telegraf bot — /start /schedule /queue /analytics /cancel /help
│   ├── scheduler.js             # node-cron every minute — post due items via twitter-api-v2
│   ├── index.js                 # Express app entry — MongoDB connect, routes, bot, scheduler
│   ├── package.json
│   ├── Dockerfile               # node:20-alpine
│   └── fly.toml                 # Fly.io config (port 3001)
├── .env.example                 # All required environment variables with comments
└── README.md
```

## Prerequisites

- **Node.js 20+** (for local development)
- **MongoDB Atlas account** (free tier works) — create a cluster at https://cloud.mongodb.com
- **X Developer account** with an OAuth 2.0 app — https://developer.twitter.com/en/portal/dashboard
  - App type: Web App
  - Callback URI: `https://postkit-server.fly.dev/auth/x/callback` (or your domain)
  - Required scopes: `tweet.read tweet.write users.read offline.access`
- **Telegram bot token** from @BotFather (`/newbot`)
- **Fly.io account** (free) — https://fly.io/app/sign-up
- **flyctl CLI** — `curl -L https://fly.io/install.sh | sh`

## Local Development

### 1. Clone and install

```bash
git clone https://github.com/youruser/postkit.git
cd postkit
```

### 2. Set up server

```bash
cd server
cp ../.env.example .env
# Edit .env with your MongoDB URI, X credentials, Telegram token, etc.
npm install
npm run dev
# Server starts on http://localhost:3001
```

### 3. Set up client

```bash
cd client
# Create client/.env
echo "VITE_API_URL=http://localhost:3001" > .env
echo "VITE_CLIENT_URL=http://localhost:5173" >> .env
npm install
npm run dev
# Client starts on http://localhost:5173
```

## Deployment to Fly.io

### Deploy the server

```bash
cd server
flyctl launch --name postkit-server --region lax --no-deploy
# Set secrets:
flyctl secrets set MONGO_URI="..." JWT_SECRET="..." X_CLIENT_ID="..." X_CLIENT_SECRET="..." TELEGRAM_BOT_TOKEN="..." CLIENT_URL="https://postkit-client.fly.dev" ADMIN_EMAIL="admin@domain.com" ADMIN_PASSWORD="yourpassword"
flyctl deploy
```

### Deploy the client

```bash
cd client
# Update .env with production server URL
flyctl launch --name postkit-client --region lax --no-deploy
flyctl secrets set VITE_API_URL="https://postkit-server.fly.dev"
flyctl deploy
```

### Update X callback URL

After deploying the server, update your X Developer Portal callback URL to:
```
https://postkit-server.fly.dev/auth/x/callback
```

## Admin Panel

Navigate to `/admin` on the client. Log in with your `ADMIN_PASSWORD`.

The first admin user is seeded automatically from `ADMIN_EMAIL` on server start.

Features:
- **Dashboard** — total users, posts today, queued posts, estimated MRR
- **Users** — table of all users with plan change dropdown
- **Blog** — create, edit, publish/unpublish, delete blog posts (Markdown content)

## Environment Variables Reference

| Variable | Where | Description |
|---|---|---|
| `MONGO_URI` | server | MongoDB Atlas connection string |
| `JWT_SECRET` | server | Secret for signing JWTs (use a long random string) |
| `X_CLIENT_ID` | server | X Developer App client ID |
| `X_CLIENT_SECRET` | server | X Developer App client secret |
| `X_CALLBACK_URL` | server | Full URL to `/auth/x/callback` on your server |
| `TELEGRAM_BOT_TOKEN` | server | Token from @BotFather |
| `CLIENT_URL` | server | URL of the deployed client (for CORS and redirects) |
| `ADMIN_EMAIL` | server | Email for the seeded admin user |
| `ADMIN_PASSWORD` | server | Password for the admin login endpoint |
| `PORT` | server | Express port (default 3001) |
| `VITE_API_URL` | client | Full URL of the deployed server |
| `VITE_CLIENT_URL` | client | Full URL of the deployed client |

## License

MIT
