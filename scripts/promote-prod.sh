#!/usr/bin/env bash
# Promote uat → main (production)

set -e

CURRENT=$(git branch --show-current)

echo "⚠️  WARNING: This will merge 'uat' into 'main' (PRODUCTION)."
echo "   Ensure UAT sign-off is complete before proceeding."
read -p "Type 'promote to production' to confirm: " CONFIRM
[ "$CONFIRM" != "promote to production" ] && echo "Aborted." && exit 1

git fetch origin
git checkout main
git pull origin main
git merge --no-ff origin/uat -m "chore: promote uat to production"
git push origin main

echo "Done. Production is now up to date with UAT."
git checkout "$CURRENT"
