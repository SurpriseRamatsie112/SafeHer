# Build stage
FROM node:18-alpine as builder

WORKDIR /usr/src/app

# Copy package files
COPY package*.json ./

# Install all dependencies (including devDependencies for build)
RUN npm ci

# Copy the rest of the application
COPY . .

# Build the frontend
RUN npm run build

# Production stage
FROM node:18-alpine

WORKDIR /usr/src/app

# Copy package files
COPY package*.json ./

# Install only production dependencies
RUN npm ci --only=production

# Copy backend files
COPY index.js ./
# If there are other backend folders, we need to copy them too. We might adjust this based on directory structure. 
# We saw `services`, `routes`, `middleware`, `config` in the root earlier.
# Wait, let's copy all source files since no separate backend folder exists. Actually, we can copy the whole app.
# Let's just copy everything and rely on .dockerignore.
COPY . .

# Copy built frontend from builder stage
COPY --from=builder /usr/src/app/dist ./dist

# Expose the API port
EXPOSE 5000

# Set Node environment to production
ENV NODE_ENV=production

# Start the application
CMD ["npm", "run", "server"]
