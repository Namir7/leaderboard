import { Config, config } from './config/config.js'
import { eventEmitterModule, EventEmitterModule } from './modules/event-emitter/event-emitter.module.js'
import { gamesModule, GamesModule } from './modules/games/games.module.js'
import { healthModule, HealthModule } from './modules/healthcheck/health.module.js'
import { messageBrokerModule, MessageBrokerModule } from './modules/message-broker/message-broker.module.js'
import { notificationsModule, NotificationsModule } from './modules/notifications/notifications.module.js'
import { playersModule, PlayersModule } from './modules/players/players.module.js'
import { winsModule, WinsModule } from './modules/wins/wins.module.js'
import { amqpModule, AmqpModule } from './packages/amqp/amqp.module.js'
import { loggerModule, LoggerModule } from './packages/logger/logger.module.js'
import { redisModule, RedisModule } from './packages/redis/redis.module.js'

type Container = {
    config: Config
    logger: LoggerModule
    redis: RedisModule
    amqp: AmqpModule
    eventEmitter: EventEmitterModule

    healthcheck: HealthModule
    messageBroker: MessageBrokerModule
    players: PlayersModule
    games: GamesModule
    notifications: NotificationsModule
    wins: WinsModule
}

const logger = loggerModule({ config })
const redis = redisModule({ config })
const eventEmitter = eventEmitterModule()
const amqp = amqpModule({ logger, eventEmitter })

const healthcheck = healthModule({ config, amqp, redis })
const messageBroker = messageBrokerModule({ config, amqp, logger, eventEmitter })
const players = playersModule({ logger, config })
const games = gamesModule({ logger, config, redis })
const notifications = notificationsModule({ config, logger, messageBroker, players })
const wins = winsModule({ config, players, redis, messageBroker })

export const container: Container = {
    config,
    logger,
    redis,
    amqp,

    eventEmitter,
    messageBroker,
    healthcheck,
    players,
    games,
    notifications,
    wins,
}
