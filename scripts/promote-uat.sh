#!/usr/bin/env bash
# Promote dev → uat branch

set -e

CURRENT=$(git branch --show-current)

echo "This will merge 'dev' into 'uat'."
read -p "Are you sure? (yes/no): " CONFIRM
[ "$CONFIRM" != "yes" ] && echo "Aborted." && exit 1

git fetch origin
git checkout uat
git pull origin uat
git merge --no-ff origin/dev -m "chore: promote dev to uat"
git push origin uat

echo "Done. UAT is now up to date with dev."
git checkout "$CURRENT"
