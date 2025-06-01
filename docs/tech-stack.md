# Tech Stack Document

## Frontend
- **React (Next.js):** Server-side rendering + routing
- **Tailwind CSS + shadcn/ui:** Rapid and consistent UI design
- **Hosting:** Vercel (preferred for Next.js)

## Backend
- **Node.js + Express or Fastify:** REST API for compatibility and user data
- **Database:** PostgreSQL (user data, builds, parts)
- **Cache:** Redis (for performance boosts on repeated queries)

## AI Layer
- **Model:** GPT-4.5 via OpenAI API
- **Orchestration:** Optional LangChain for agent-style workflows

## Data Integration
- **Sources:** PCPartPicker API, Amazon/Newegg/MicroCenter APIs, or custom scrapers
- **Affiliate Handling:** Use UTM links and monetization partners (Amazon Associates, etc.)

## DevOps
- **CI/CD:** GitHub Actions, Vercel Deployment
- **Monitoring:** Sentry for frontend/backend errors
- **Optional Backend Hosting:** Supabase, Railway, Render