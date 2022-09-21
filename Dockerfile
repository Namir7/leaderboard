FROM node:18.3-alpine as build
LABEL stage=builder
WORKDIR /app

COPY package.json .
COPY package-lock.json .
RUN npm ci

COPY tsconfig.json .
COPY ./types ./types
COPY ./src ./src

RUN npm run build

FROM node:18.3-alpine
WORKDIR /app
COPY package.json .
COPY package-lock.json .
RUN npm ci --omit=dev
COPY --from=build ./app/dist .
COPY ./version ./version
CMD ["node", "./index.js"]
