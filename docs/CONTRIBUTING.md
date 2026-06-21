# Contributing — Asia Part Picker

## Quick Start

```bash
cp .env.example .env.local   # fill in your dev secrets
npm install
npm run dev                   # starts on http://localhost:3000
```

## Branch Naming

| Type | Pattern | Example |
|------|---------|---------|
| Feature | `feature/<short-description>` | `feature/gpu-filter` |
| Bug fix | `fix/<short-description>` | `fix/currency-null` |
| Agent work | `feature/agent-<task>` | `feature/agent-part-search` |

## The Ponytail Ladder (run before every commit)

Before writing any code, answer these in order:

1. Does this need to exist right now?
2. Does stdlib/Next.js/React already do this?
3. Is there an installed dep that handles it?
4. Can it be one line?
5. Otherwise — minimum viable code only

Run `/ponytail-review` in Claude Code to check your diff.

## PR Checklist

- [ ] Branch is off `dev`, not `main`
- [ ] `npm run lint` passes
- [ ] `npm run build` passes
- [ ] Ponytail ladder applied to the diff
- [ ] No secrets committed (no API keys, no `.env.local`)
- [ ] PR description explains the WHY, not just the what

## Environment Variables

Never hardcode secrets. Copy `.env.example` → `.env.local` and fill in values locally.
`.env.local` is gitignored — it will never be committed.
