import Redis from 'ioredis'

export type RedisConfig = {
    username: string
    password: string
    host: string
    port: number
}

export const createRedisInstance = (config: RedisConfig) => new Redis({
    host: config.host,
    port: config.port,
    username: config.username,
    password: config.password,
})
