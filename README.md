Pastebin-Lite
A minimal Pastebin-like web application that allows users to create text pastes and share them via
a unique URL.
Pastes can optionally expire based on time (TTL) or view count.

Features
- Create a text paste
- Generate a shareable URL
- View paste as HTML
- Fetch paste via API
- Time-based expiry (TTL)
- View-count limit
- Deterministic time support for testing
- Redis-based persistent storage
  
Tech Stack
- Next.js (App Router)
- TypeScript
- Upstash Redis (Persistence)
- Vercel (Deployment)
  
Project Structure
src/
■■ app/
■ ■■ api/
■ ■ ■■ healthz/route.ts
■ ■ ■■ pastes/
■ ■ ■■ route.ts
■ ■ ■■ [id]/route.ts
■ ■■ p/[id]/page.tsx
■ ■■ page.tsx
■ ■■ layout.tsx
■■ lib/kv.ts

API Routes
GET /api/healthz
Returns application health status.

POST /api/pastes
Creates a new paste.
Request body:
{
"content": "string",
"ttl_seconds": 60,
"max_views": 5
}

GET /api/pastes/:id
Fetches paste content and reduces remaining views.

GET /p/:id
Displays paste content as HTML.

Environment Variables
KV_REST_API_URL=your_upstash_url
KV_REST_API_TOKEN=your_upstash_token
TEST_MODE=0

Running Locally
1. Install dependencies
npm install
2. Create .env.local with the required variables
3. Run the development server
npm run dev
4. Open http://localhost:3000

Deployment
The application is deployed on Vercel.
Environment variables are configured in the Vercel dashboard.

GitHub Repository
https://github.com/Sowmi2904/pastebin-lite
