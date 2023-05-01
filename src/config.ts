import { TWinnersConfig } from './app/types/index.js'

export const logLevel = process.env.LOG_LEVEL ?? 'warn'

export const nodeEnv = process.env.NODE_ENV ?? 'prod'
export const storagePath = process.env.STORAGE_PATH ?? '/app/storage'
export const http = {
    port: Number(process.env.HTTP_PORT ?? 80),
    host: process.env.HTTP_HOST ?? '127.0.0.1',
}

export const gameServiceConfig = {
    host: process.env.GAMES_HOST ?? 'games',
    port: process.env.GAMES_PORT ?? '80',
}

export const userServiceConfig = {
    host: process.env.USERS_HOST ?? 'users',
    port: process.env.USERS_PORT ?? '80',
}

export const rb = {
    host: process.env.RB_HOST,
    port: Number(process.env.RB_PORT ?? 5672),
    username: process.env.RB_USERNAME,
    password: process.env.RB_PASSWORD,
}

export const winnersConfig: TWinnersConfig = {
    RUB: { amount: Number(process.env.LIMIT_AMOUNT_RUB ?? 300) },
    time: Number(process.env.LIMIT_TIME ?? 5000),
    countTopWinners: Number(process.env.COUNT_TOP_WINNERS ?? 7),
    countCurrentWinners: Number(process.env.COUNT_CURRENT_WINNERS ?? 7),
    queue: process.env.WINNERS_QUEUE,
}
