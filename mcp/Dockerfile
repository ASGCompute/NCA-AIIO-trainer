# Remote (Streamable HTTP) ASG Academy MCP server. Build from the repo root:
#   fly deploy --config mcp/fly.toml --dockerfile mcp/Dockerfile
# The whole repo is copied so new course folders are picked up automatically.
FROM node:22-alpine
WORKDIR /app
COPY . .
RUN node tools/build-reference.mjs && node tools/build-articles.mjs && node tools/agent-pack.mjs
ENV NODE_ENV=production PORT=8080
EXPOSE 8080
USER node
CMD ["node", "mcp/server.mjs", "--http"]
