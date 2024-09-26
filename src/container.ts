import { Channel } from 'amqplib'
import * as opts from './config.js'
import { healthcheckModule, HealthcheckModule } from './modules/healthcheck/health.module.js'
import { notificationsModule, NotificationsModule } from './modules/notifications/norifications.module.js'
import { playersModule, PlayersModule } from './modules/players/players.module.js'
import { winsModule, WinsModule } from './modules/wins/wins.module.js'
import { loggerModule, LoggerModule } from './packages/logger/logger.module.js'
import { redisModule, RedisModule } from './packages/redis/redis.module.js'
import { createChannel } from './packages/rmq/rmq.js'

type Container = {
    nodeEnv: string
    httpOpts: any
    channel: Channel
    logger: LoggerModule
    redis: RedisModule

    healthcheck: HealthcheckModule
    players: PlayersModule
    notifications: NotificationsModule
    wins: WinsModule
}

const {
    http: httpOpts,
    rb: rbOpts,
    logLevel,
    nodeEnv,
} = opts

const logger = loggerModule({ config: { level: logLevel } })
const redis = redisModule({
    config: {
        host: 'localhost',
        password: undefined,
        port: 6379,
        username: undefined,
    },
})

const channel = await (async () => {
    try {
        const c = await createChannel({
            host: rbOpts.host,
            port: rbOpts.port,
            user: rbOpts.username,
            pass: rbOpts.password,
        })

        return c
    } catch (e) {
        logger.instance.error('problem with rabbitmq')
        logger.instance.error(e)
        process.exit(1)
    }
})()

export { httpOpts }

const healthcheck = healthcheckModule()
const players = playersModule({ logger })
const notifications = notificationsModule({ channel, logger })
const wins = winsModule({ logger, queue: 'win-event-consumer-queue-1', players, redis })

export const container: Container = {
    nodeEnv,
    httpOpts,
    channel,
    logger,
    redis,

    healthcheck,
    players,
    notifications,
    wins,
}
