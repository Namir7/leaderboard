FROM --platform=linux/amd64 node:18.3-alpine as build
LABEL stage=builder
WORKDIR /app

COPY package.json .
COPY package-lock.json .
RUN npm ci

COPY tsconfig.json .
COPY ./src ./src

RUN npm run build

FROM --platform=linux/amd64 node:18.3-alpine
WORKDIR /app
COPY package.json .
COPY package-lock.json .
RUN npm ci --omit=dev
COPY --from=build ./app/dist .
COPY ./version ./version
COPY ./migrations ./migrations
COPY ./scripts ./scripts
COPY knexfile.cjs .
# COPY ./seeds ./seeds
# COPY ./schemas ./schemas
CMD ["node", "./index.js"]
