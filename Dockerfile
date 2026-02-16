FROM node:20-alpine AS builder

WORKDIR /app

RUN npm install -g pnpm

COPY package.json pnpm-lock.yaml ./

RUN pnpm install --frozen-lockfile

COPY . .

RUN pnpm run build

FROM node:20-alpine

WORKDIR /app

RUN npm install -g pnpm http-server

COPY --from=builder /app/dist ./dist

EXPOSE 7777

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:7777', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

CMD ["http-server", "dist", "-p", "7777", "-c-1"]
