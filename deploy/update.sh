#!/bin/bash
set -e

echo "============================================="
echo "  🚀 Updating Webin10 Platform on EC2        "
echo "============================================="

# 1. Pull latest code from GitHub (safely stashing any local changes like nginx certs)
echo "--> 1. Pulling latest code..."
git stash || true
git pull origin main

# 2. Sync environment variables for frontend Next.js builds if needed
if [ -f .env ]; then
  set -a
  source .env
  set +a
fi

# Ensure .env.local exists for Super Admin
if [ ! -f apps/super-admin/.env.local ]; then
  echo "NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL:-https://api.webin10.in/api/v1}" > apps/super-admin/.env.local
  echo "--> Created apps/super-admin/.env.local"
fi

# Ensure .env.local exists for Business Admin
if [ ! -f apps/business-admin/.env.local ]; then
  {
    echo "NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL:-https://api.webin10.in/api/v1}"
    echo "NEXT_PUBLIC_APP_URL=${NEXT_PUBLIC_APP_URL:-https://webin10.in}"
  } > apps/business-admin/.env.local
  echo "--> Created apps/business-admin/.env.local"
fi

# 3. Install any new dependencies
echo "--> 2. Installing dependencies..."
pnpm install

# 4. Generate Prisma client & sync database schema if changed
echo "--> 3. Syncing Prisma & database schema..."
pnpm --filter @webin10/backend exec prisma generate
pnpm --filter @webin10/backend exec prisma db push

# 5. Build backend and frontend applications
echo "--> 4. Building applications..."
pnpm build

# 6. Recreate PM2 processes cleanly (ensures fork mode + updated env)
echo "--> 5. Restarting PM2 processes..."
pm2 delete ecosystem.config.js || true
pm2 start ecosystem.config.js
pm2 save

echo "============================================="
echo "  ✅ Webin10 successfully updated and live!   "
echo "============================================="
