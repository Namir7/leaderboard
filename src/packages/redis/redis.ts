import Redis from 'ioredis'
import { RedisConfig } from '../../config/includes/redis.config.js'

export const createRedisInstance = (config: RedisConfig) => new Redis({
    host: config.host,
    port: config.port,
    username: config.username,
    password: config.password,
    db: config.db,
})
