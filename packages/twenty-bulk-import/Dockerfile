FROM node:24-alpine AS builder
WORKDIR /app
COPY packages/twenty-bulk-import/package.json ./package.json
RUN npm install
COPY packages/twenty-bulk-import/src ./src
COPY packages/twenty-bulk-import/nest-cli.json ./
COPY packages/twenty-bulk-import/tsconfig.json ./tsconfig.json
RUN sed -i 's|"extends": "../../tsconfig.base.json",||' tsconfig.json
RUN npx nest build

FROM node:24-alpine
WORKDIR /app
RUN mkdir -p /tmp/imports
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY packages/twenty-bulk-import/package.json ./package.json
EXPOSE 3003
CMD ["node", "dist/main"]
