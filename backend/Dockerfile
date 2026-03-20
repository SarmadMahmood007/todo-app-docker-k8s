# ── Base Image ──────────────────────────────────────────────────
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy dependency files first (Docker layer caching)
COPY package.json ./
RUN npm install --production

# Copy application source
COPY . .

# Expose API port
EXPOSE 5000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD wget -qO- http://localhost:5000/health || exit 1

# Start the application
CMD ["node", "src/server.js"]
