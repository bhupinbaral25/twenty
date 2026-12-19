FROM node:24-alpine AS builder
WORKDIR /app
COPY packages/twenty-recording/package.json ./package.json
RUN npm install
COPY packages/twenty-recording/src ./src
COPY packages/twenty-recording/nest-cli.json ./
COPY packages/twenty-recording/tsconfig.json ./tsconfig.json
RUN sed -i 's|"extends": "../../tsconfig.base.json",||' tsconfig.json
RUN npx nest build

FROM node:24-alpine
WORKDIR /app
RUN mkdir -p /data/recordings
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY packages/twenty-recording/package.json ./package.json
EXPOSE 3002
CMD ["node", "dist/main"]
