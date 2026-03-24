# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY tsconfig.json ./
COPY src/ ./src/

RUN npm run build

# Production stage
FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --production

COPY --from=builder /app/dist ./dist

# Variáveis de ambiente padrão
ENV PORT=3000
ENV AUTH_PATH=auth_info
ENV NODE_ENV=production

EXPOSE 3000

CMD ["node", "dist/index.js"]
