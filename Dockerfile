# Stage 1: Base Image
FROM node:20 AS base

RUN apt-get update && apt-get install -y \
    libc6-dev \
    postgresql-client \
    openssl \
    libssl-dev \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

ARG NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
ARG CLERK_SECRET_KEY
ARG DATABASE_URL
ARG NEXT_PUBLIC_ADMIN_EMAIL
ARG NEXT_PUBLIC_ADMIN_PASSWORD  
ARG UPLOADTHING_TOKEN

# Stage 2: Dependencies
FROM base AS deps
COPY package.json pnpm-lock.yaml ./
RUN corepack enable && pnpm install --frozen-lockfile

# Stage 3: Build the application
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN corepack enable && corepack prepare pnpm@latest --activate

# Generate Prisma client at build time
RUN npx prisma generate

# Uncomment if you want to build Next.js app
# RUN pnpm build

# Stage 4: Production Image
FROM base AS runner
WORKDIR /app

RUN corepack enable && corepack prepare pnpm@latest --activate

ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production
ENV PORT=4000
ENV HOSTNAME="0.0.0.0"

# Copy app from builder stage (running as root)
COPY --from=builder /app ./

# Copy entrypoint and give execute permission
COPY docker-entrypoint.sh ./
RUN chmod +x docker-entrypoint.sh

# No chown needed since running as root

EXPOSE 4000

ENTRYPOINT ["./docker-entrypoint.sh"]
