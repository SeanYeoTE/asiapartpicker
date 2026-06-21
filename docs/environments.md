# Environment Setup Guide

## Overview

| Env | Branch | URL | Supabase Project |
|-----|--------|-----|-----------------|
| Development | `dev`, `feature/*` | localhost:3000 | dev project |
| UAT | `uat` | uat.asiapartpicker.com (TBD) | uat project |
| Production | `main` | asiapartpicker.com (TBD) | prod project |

## Local Development Setup

```bash
# 1. Clone and install
git clone <repo>
cd asiapartpicker
npm install

# 2. Set up env
cp .env.example .env.local

# 3. Fill in .env.local with your dev Supabase credentials
#    Get them from: https://supabase.com/dashboard → your dev project → Settings → API

# 4. Start dev server
npm run dev
```

## Running UAT Locally

```bash
npm run dev:uat
# Loads .env.uat — fill in UAT Supabase credentials there
```

## CI/CD Environment Variables (GitHub Actions Secrets)

Add these in GitHub → Settings → Secrets and variables → Actions:

| Secret Name | Used in |
|-------------|---------|
| `NEXT_PUBLIC_SUPABASE_URL_UAT` | UAT deploy |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY_UAT` | UAT deploy |
| `NEXT_PUBLIC_SUPABASE_URL_PROD` | Prod deploy |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY_PROD` | Prod deploy |
| `NEXT_PUBLIC_OPENAI_API_KEY_PROD` | Prod deploy |

## Supabase Project Setup (Recommended)

1. Go to https://supabase.com/dashboard
2. Create 3 projects: `asiapartpicker-dev`, `asiapartpicker-uat`, `asiapartpicker-prod`
3. Run migrations in each: `supabase db push --project-ref <ref>`
4. Put dev credentials in `.env.local`
5. Put UAT/prod credentials in GitHub Secrets only

## Checking Which Environment You're In

```typescript
import env from '@/config/env';
console.log(env.appEnv); // 'development' | 'uat' | 'production'
```
