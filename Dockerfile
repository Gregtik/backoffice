FROM node:20-alpine AS builder

# Install pnpm
RUN npm install -g pnpm

# Set working directory
WORKDIR /app

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy source code
COPY . .

# Build the application (Vite build outputs to "build" as configured in vite.config.ts)
RUN pnpm run build

# Production stage
FROM node:20-alpine AS production

# Install a simple static file server
RUN npm install -g serve

# Set working directory
WORKDIR /app

# Copy built application from builder stage
COPY --from=builder /app/build ./build

# Configure port (container will listen on 3002)
ENV PORT=3002
ENV HOST=0.0.0.0

# Expose port for the container
EXPOSE 3002

# Start the static file server
CMD ["serve", "-s", "build", "-l", "3002"]


