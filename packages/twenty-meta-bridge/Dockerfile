FROM node:24-alpine AS builder
WORKDIR /app
COPY packages/twenty-meta-bridge/package.json ./package.json
RUN npm install
COPY packages/twenty-meta-bridge/src ./src
COPY packages/twenty-meta-bridge/nest-cli.json ./
COPY packages/twenty-meta-bridge/tsconfig.json ./tsconfig.json
RUN sed -i 's|"extends": "../../tsconfig.base.json",||' tsconfig.json
RUN npx nest build

FROM node:24-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY packages/twenty-meta-bridge/package.json ./package.json
EXPOSE 3001
CMD ["node", "dist/main"]
