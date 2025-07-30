#!/bin/sh

set -e

# Print environment variables
echo "📦 Environment variables:"
echo "NEXT_PUBLIC_APP_URL=${NEXT_PUBLIC_APP_URL}"
echo "NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=${NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}"
echo "CLERK_SECRET_KEY=${CLERK_SECRET_KEY}"
echo "NEXT_PUBLIC_CLERK_SIGN_IN_URL=${NEXT_PUBLIC_CLERK_SIGN_IN_URL}"
echo "NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=${NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL}"
echo "NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=${NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL}"
echo "DATABASE_URL=${DATABASE_URL}"
echo "DB_NAME=${DB_NAME}"
echo "DB_USER=${DB_USER}"
echo "DB_PASS=${DB_PASS}"
echo "DB_HOST=${DB_HOST}"
echo "DB_PORT=${DB_PORT}"
echo "NEXT_PUBLIC_ADMIN_EMAIL=${NEXT_PUBLIC_ADMIN_EMAIL}"
echo "NEXT_PUBLIC_ADMIN_PASSWORD=${NEXT_PUBLIC_ADMIN_PASSWORD}"
echo "UPLOADTHING_TOKEN=${UPLOADTHING_TOKEN}"

# Wait for the PostgreSQL database to be ready
echo "Waiting for the database to be ready at ${DB_HOST}:${DB_PORT}... USER: ${DB_USER} PASS: ${DB_PASS} NAME: ${DB_NAME}"
until pg_isready -h "${DB_HOST}" -p "${DB_PORT}" -U "${DB_USER}"; do
  sleep 1
done

echo "✅ Database is ready!"

# Generate Prisma client
echo "🛠 Generating Prisma client..."
npx prisma generate 

# Run Prisma migrations
echo "🧩 Running Prisma migrations..."
npx prisma migrate deploy

# Build Next.js app
echo "🏗 Building TekPlay..."
npm run build

# Start the application
echo "🚀 Starting TekPlay..."
exec npm start