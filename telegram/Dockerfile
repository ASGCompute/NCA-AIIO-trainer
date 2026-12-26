# Telegram bot for ASG Academy. Build from the repo root:
#   fly deploy --config telegram/fly.toml --dockerfile telegram/Dockerfile
FROM node:22-alpine
WORKDIR /app
COPY . .
ENV NODE_ENV=production PORT=8080 TELEGRAM_DATA_DIR=/data
EXPOSE 8080
USER node
CMD ["node", "telegram/server.mjs"]
