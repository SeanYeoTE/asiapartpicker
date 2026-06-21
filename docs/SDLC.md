# SDLC Guide — Asia Part Picker

## What is SDLC?

SDLC (Software Development Lifecycle) is the structured process that governs how code moves from idea to production safely. It prevents the most common cause of production incidents: untested code going live.

```
Idea → Dev → UAT → Prod
        ↑       ↑      ↑
   (build it) (test) (ship it)
```

---

## The 3 Environments

| Environment | Purpose | Who uses it | Data |
|-------------|---------|-------------|------|
| **DEV** | Active development. Breaking changes are OK here. | Developers, AI agents | Seeded fake data |
| **UAT** | User Acceptance Testing. "Does this work for real users?" | QA, stakeholders, PMs | Sanitised copy of prod |
| **PROD** | Live. Real users, real money, real consequences. | End users | Real data |

**The golden rule:** Code only flows forward — Dev → UAT → Prod. Never backward.

---

## The Git Branch Strategy

```
main        ──────────────────────────────────────► PROD (protected — PR + review required)
              ↑ only after UAT sign-off
uat         ──────────────────────────────────────► UAT (protected — PR required)
              ↑ only after dev testing passes
dev         ──────────────────────────────────────► DEV (integration branch)
              ↑ feature branches merge here
feature/*   ──────────────────────────────────────► Your work / agent work
```

**Agents never push directly to `main` or `uat`.** Always go through a PR.

---

## Environment Variables — The Secure Way

### The Problem
Hardcoding API keys in source code = they end up in git history forever, even after deletion. Anyone with repo access can steal them.

### The Solution: Layered .env files

```
.env.example        ← Template only. Committed. Shows keys, no values.
.env.development    ← Dev defaults. Committed. No secrets.
.env.uat            ← UAT defaults. Committed. No secrets.
.env.local          ← Your local overrides. GITIGNORED. Put real dev secrets here.
.env.production     ← NEVER EXISTS as a file. Lives in CI/CD secrets only.
```

Next.js loads these automatically:
- `next dev` loads `.env.development` + `.env.local`
- `next build` loads `.env.production` (from CI secrets)
- `next dev --env-file .env.uat` loads UAT config

### Setting up locally
```bash
cp .env.example .env.local
# Fill in real values in .env.local — it's gitignored, safe
```

---

## What is "Supabase per environment"?

Each environment (dev, uat, prod) should have its own **separate Supabase project**. This means:

- Dev agents can drop and recreate tables freely — prod is untouched
- A bad migration in UAT can't nuke production data
- You rotate prod secrets without touching dev

Create 3 projects at supabase.com and put each project's URL + anon key in the matching env file.

---

## CI/CD Pipeline

### What CI does (runs on every PR)
1. Lint (`next lint`)
2. Build (`next build`)
3. If either fails → PR is blocked

### What CD does
- Push to `dev` → deploys to DEV environment automatically
- Push to `uat` → deploys to UAT automatically
- Push to `main` → deploys to PROD (requires manual approval gate)

---

## Security Checklist (per deployment)

- [ ] No secrets in source code (use `git log -S "sk-"` to check)
- [ ] `.env.production` not in git (`git ls-files | grep .env.production`)
- [ ] Branch protection enabled on `main` and `uat`
- [ ] Supabase RLS (Row Level Security) enabled on all tables
- [ ] API keys rotated if any were accidentally committed

---

## Multi-Agent Workflow

Each AI agent works on a `feature/agent-<task>` branch and opens a PR to `dev`.

**Before a PR merges:**
1. CI must pass (lint + build)
2. Ponytail review passes (`/ponytail-review` in Claude Code)
3. Human or senior agent reviews the diff

**Promoting to UAT:**
```bash
./scripts/promote-uat.sh
```

**Promoting to Prod:**
```bash
./scripts/promote-prod.sh
```
