# Base image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install ALL dependencies (devDependencies are needed for the build step)
RUN npm ci

# Copy application code
COPY . .

# Build TypeScript code
RUN npm run build

# Drop devDependencies so the runtime image stays production-only
RUN npm prune --omit=dev

# Set environment variables
ENV NODE_ENV=production

# Expose port
EXPOSE 3000

# Start application
CMD ["node", "dist/index.js"]
