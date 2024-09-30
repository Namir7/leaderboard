export type RedisConfig = {
    username: string
    password: string
    host: string
    port: number
}

const host = process.env.REDIS_HOST
const port = Number(process.env.REDIS_PORT ?? 6379)
const username = process.env.REDIS_USERNAME
const password = process.env.REDIS_PASSWORD

export const redisConfig: RedisConfig = {
    host,
    port,
    username,
    password,
}
