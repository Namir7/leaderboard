import Redis from 'ioredis'
import { createRedisInstance } from './redis.js'
import { RedisConfig } from '../../config/includes/redis.config.js'

export type RedisModule = {
    instance: Redis
}

type Deps = {
    config: RedisConfig
}

export const redisModule = ({ config }: Deps): RedisModule => {
    const instance = createRedisInstance(config)

    return { instance }
}
