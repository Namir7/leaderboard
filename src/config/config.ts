import { appConfig } from './includes/app.config'
import { dbConfig } from './includes/db.config'
import { healthConfig } from './includes/health.config'
import { queuesConfig } from './includes/queues.config'
import { redisConfig } from './includes/redis.config'
import { rmqConfig } from './includes/rmq.config'
import { winsConfig } from './includes/wins.config'

export const config = {
    app: appConfig,
    db: dbConfig,
    redis: redisConfig,
    rmq: rmqConfig,
    wins: winsConfig,
    health: healthConfig,
    queues: queuesConfig,
}

export type Config = typeof config
