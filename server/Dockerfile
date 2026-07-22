# Stage 1: Install dependencies
FROM node:20-alpine AS deps
WORKDIR /app
COPY ./server/package*.json ./
RUN npm ci

# Stage 2: Run server
FROM node:20-alpine
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY ./server ./
EXPOSE 5000
CMD ["node", "index.js"]
