import { Config, config } from './config/config.js'
import { winsConfig } from './config/includes/wins.config.js'
import { healthcheckModule, HealthcheckModule } from './modules/healthcheck/health.module.js'
import { messageBrokerModule, MessageBrokerModule } from './modules/message-broker/message-broker.module.js'
import { notificationsModule, NotificationsModule } from './modules/notifications/notifications.module.js'
import { playersModule, PlayersModule } from './modules/players/players.module.js'
import { winsManagerModule, WinsManagerModule } from './modules/wins-storage/wins-manager.module.js'
import { winsModule, WinsModule } from './modules/wins/wins.module.js'
import { loggerModule, LoggerModule } from './packages/logger/logger.module.js'
import { redisModule, RedisModule } from './packages/redis/redis.module.js'

type Container = {
    config: Config
    logger: LoggerModule
    redis: RedisModule
    messageBroker: MessageBrokerModule

    healthcheck: HealthcheckModule
    players: PlayersModule
    notifications: NotificationsModule
    wins: WinsModule
    winsManager: WinsManagerModule
}

const logger = loggerModule({ config: { level: config.app.logLevel } })
const redis = redisModule({ config: config.redis })
const messageBroker = messageBrokerModule({
    queues: [config.messageBroker.wins],
    exchangers: [config.messageBroker.notifications],
    logger,
})

const healthcheck = healthcheckModule({ config: config.clients, messageBroker, redis })
const players = playersModule({ logger, config: config.clients.users })
const notifications = notificationsModule({
    config: config.notifications,
    consumeQueue: config.messageBroker.wins.name,
    publishExchanger: config.messageBroker.notifications.name,
    logger,
    messageBroker,
    players,
})
const wins = winsModule({
    consumeQueue: config.messageBroker.wins.name,
    config: winsConfig,
    players,
    redis,
    messageBroker,
})
const winsManager = winsManagerModule({
    consumeQueue: config.messageBroker.wins.name,
    dbConfig: config.db,
    messageBroker,
})

export const container: Container = {
    config,
    logger,
    redis,
    messageBroker,

    healthcheck,
    players,
    notifications,
    wins,
    winsManager,
}
