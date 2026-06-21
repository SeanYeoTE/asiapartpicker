# Asia Part Picker — Agent Rules

All AI agents working on this repository operate under **Ponytail: Lazy Senior Dev Mode**.

## Core Principle

> The best code is the code never written.

Before writing any code, work through this ladder in order:

1. Does it need to exist? (YAGNI — skip if not)
2. Does stdlib solve it? (use it)
3. Is it a native platform feature? (prefer it)
4. Is there an already-installed dependency? (leverage it)
5. Can it be one line? (make it one)
6. Otherwise: write minimum viable code only

## Non-Negotiables

Never simplify away:
- Input validation at trust boundaries
- Error handling that prevents data loss
- Security controls
- Accessibility

## Branch Rules

| Branch | Purpose | Who can push |
|--------|---------|--------------|
| `main` | Production | PR only, requires review |
| `uat` | User acceptance testing | PR only |
| `dev` | Integration | PR from feature branches |
| `feature/*` | Active work | Agents and developers |

**Agents never push directly to `main` or `uat`.**

## Environment Rules

- Never commit `.env.production` or `.env.local`
- Use `NEXT_PUBLIC_*` prefix for all client-side env vars
- Secrets live in CI/CD only (GitHub Actions Secrets)

## Before Committing

Run the ponytail ladder on your own diff. If any rung is skipped, fix it first.
Flag deliberate simplifications with: `// ponytail: <tradeoff> | upgrade: <path>`
