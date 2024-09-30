import { Config, config } from './config/config.js'
import { winsConfig } from './config/includes/wins.config.js'
import { healthcheckModule, HealthcheckModule } from './modules/healthcheck/health.module.js'
import { notificationsModule, NotificationsModule } from './modules/notifications/notifications.module.js'
import { playersModule, PlayersModule } from './modules/players/players.module.js'
import { winsModule, WinsModule } from './modules/wins/wins.module.js'
import { loggerModule, LoggerModule } from './packages/logger/logger.module.js'
import { redisModule, RedisModule } from './packages/redis/redis.module.js'
import { rmqModule, RmqModule } from './packages/rmq/rmq.module.js'

type Container = {
    config: Config
    rmq: RmqModule
    logger: LoggerModule
    redis: RedisModule

    healthcheck: HealthcheckModule
    players: PlayersModule
    notifications: NotificationsModule
    wins: WinsModule
}

const logger = loggerModule({ config: { level: config.app.logLevel } })
const redis = redisModule({ config: config.redis })
const rmq = await rmqModule({ config: config.rmq, logger })

const healthcheck = healthcheckModule({ config: config.clients })
const players = playersModule({ logger, config: config.clients.users })
const notifications = notificationsModule({ queue: config.queues.notifications, rmq, logger })
const wins = winsModule({
    config: winsConfig,
    queue: config.queues.wins,
    funout: config.queues.winsFunout,
    logger,
    players,
    redis,
})

export const container: Container = {
    config,
    rmq,
    logger,
    redis,

    healthcheck,
    players,
    notifications,
    wins,
}
