import Redis from 'ioredis'
import { Config } from '../../config/config.js'
import { createRedisInstance } from './redis.js'
import { RedisService } from './redis.service.js'

export type RedisModule = {
    instance: Redis
    service: RedisService
}

type Deps = {
    config: Config
}

export const redisModule = ({ config }: Deps): RedisModule => {
    const instance = createRedisInstance(config.redis)
    const service = new RedisService({ instance })

    return { instance, service }
}
