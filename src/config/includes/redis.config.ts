export type RedisConfig = {
    username: string
    password: string
    host: string
    port: number
    db: number
}

const host = process.env.REDIS_HOST || '0.0.0.0'
const port = Number(process.env.REDIS_PORT ?? 6379)
const username = process.env.REDIS_USERNAME
const password = process.env.REDIS_PASSWORD
const db = Number(process.env.REDIS_DB) || 0

export const redisConfig: RedisConfig = {
    host,
    port,
    username,
    password,
    db,
}
