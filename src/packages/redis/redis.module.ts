import Redis from 'ioredis'
import { createRedisInstance } from './redis.js'

export type RedisModule = {
    instance: Redis
}

type Deps = {
    config: {
        username: string
        password: string
        host: string
        port: number
    }
}

export const redisModule = ({ config }: Deps): RedisModule => {
    const instance = createRedisInstance(config)

    return { instance }
}
