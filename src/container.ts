import { Config, config } from './config/config.js'
import { winsConfig } from './config/includes/wins.config.js'
import { gamesModule, GamesModule } from './modules/games/games.module.js'
import { healthcheckModule, HealthcheckModule } from './modules/healthcheck/health.module.js'
import { notificationsModule, NotificationsModule } from './modules/notifications/notifications.module.js'
import { playersModule, PlayersModule } from './modules/players/players.module.js'
import { winsManagerModule, WinsManagerModule } from './modules/wins-storage/wins-manager.module.js'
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
    winsManager: WinsManagerModule
    games: GamesModule
}

const logger = loggerModule({ config: { level: config.app.logLevel } })
const redis = redisModule({ config: config.redis })
const rmq = await rmqModule({ config: config.rmq, logger })

const healthcheck = healthcheckModule({ config: config.clients })
const players = playersModule({ logger, config: config.clients.users })
const notifications = notificationsModule({ queue: config.queues.notifications, rmq, logger })
const wins = winsModule({ config: winsConfig, players, redis })
const winsManager = winsManagerModule({ dbConfig: config.db })
const games = gamesModule({
    logger,
    notifications,
    players,
    queues: config.queues,
    wins,
    winsManager,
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
    winsManager,
    games,
}
