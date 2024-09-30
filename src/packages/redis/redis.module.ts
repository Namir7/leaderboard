import Redis from 'ioredis'
import { createRedisInstance } from './redis.js'
import { RedisConfig } from '../../config/includes/redis.config.js'
import { RedisService } from './redis.service.js'

export type RedisModule = {
    instance: Redis
    service: RedisService
}

type Deps = {
    config: RedisConfig
}

export const redisModule = ({ config }: Deps): RedisModule => {
    const instance = createRedisInstance(config)
    const service = new RedisService({ instance })

    return { instance, service }
}
