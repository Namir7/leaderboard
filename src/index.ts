import Redis from 'ioredis'
import * as opts from './config.js'
import { App } from './app/index.js'
import logger from './app/packages/logger/pino.js'
import server from './http/index.js'
import httpClient from './app/packages/httpClient/axios.js'
import { PlayersClient } from './app/implementation/infra/httpClient/players.js'
import { NotificationsService } from './app/implementation/infra/amqpClient/notifications.js'
import rabbitMq from './app/packages/messageBroker/rabbitMq.js'
import amqp from './amqp/index.js'
import { HttpServiceHealth } from './app/implementation/healthcheck/http.js'
import { RabbitHealth } from './app/implementation/healthcheck/rabbitmq.js'
import { Healthchecker } from './app/implementation/healthcheck/Healthchecker.js'
import { WinsManager } from './app/implementation/aggregates/winsManager.js'
import { WinsDBManager } from './app/winsStorage/winsDBManager.js'
import knexConfig from './app/winsStorage/knexConfig.js'
import knexConnect from './app/winsStorage/knexConnect.js'
import { WinsConsumer } from './refactor/wins.consumer.js'
import { TopWinsService } from './refactor/services/top-wins.service.js'
import { LastWinsService } from './refactor/services/last-wins.service.js'
import { WinsController } from './refactor/wins.controller.js'
import { TopActualWinsService } from './refactor/services/top-actual-wins.service.js'
import { day, hour, minute, RedisTimeSeriesStorage } from './refactor/storages/redis.time-series.storage.js'
import { RedisSortedListStorage } from './refactor/storages/redis.sorted-list.storage.js'
import { RedisQueueStorage } from './refactor/storages/redis.queue.storage.js'

const { http: httpOpts, rb: rbOpts, gameServiceConfig, userServiceConfig, logLevel, storagePath, winnersConfig, nodeEnv } = opts
const pino = logger({ logLevel })

const axiosGames = httpClient(gameServiceConfig)
const axiosUsers = httpClient(userServiceConfig)
let rbChannel
try {
    rbChannel = await rabbitMq(rbOpts)
} catch (e) {
    pino.error('problem with rabbitmq')
    pino.error(e)
    process.exit(1)
}

const playersClient = new PlayersClient({ axios: axiosUsers })
const notificationsService = new NotificationsService({ channel: rbChannel, logger: pino })

const dbProvider = knexConnect(knexConfig.connection)

const winsStorage = new WinsDBManager(dbProvider)
const winsManager = new WinsManager(winsStorage)

const usersHealth = new HttpServiceHealth(axiosUsers)
const gamesHealth = new HttpServiceHealth(axiosGames)
const rabbitHealth = new RabbitHealth()
const health = new Healthchecker({
    usersHealth,
    gamesHealth,
    rabbitHealth,
})

const app = new App({
    playersClient,
    notificationsService,
    logger: pino,
    config: {
        storagePath,
        winnersConfig,
    },
    health,
})

// refactor

const redis = new Redis()

const redisSortedListStorage = new RedisSortedListStorage({
    options: { capacity: 100 },
    prefix: 'leaderboard_top_wins_',
    redis,
})

export const topWins = new TopWinsService({ storage: redisSortedListStorage })

const redisQueueStorage = new RedisQueueStorage({
    options: { capacity: 100 },
    prefix: 'leaderboard_top_wins_',
    redis,
})

const lastWins = new LastWinsService({ storage: redisQueueStorage })

const retention = day
const bucketSize = minute
// const bucketSize = hour

const redisTimeServiceStorage = new RedisTimeSeriesStorage({
    prefix: 'leaderboard_top_recent_wins_',
    redis,
    options: {
        retention,
        bucketSize,
    },
})

const topActualWins = new TopActualWinsService({
    storage: redisTimeServiceStorage,
    options: { retention },
})

const winsConsumer = new WinsConsumer({
    queue: 'win-event-consumer-queue-1',
    logger: pino,
    topWins,
    lastWins,
    topActualWins,
})

export const winsController = new WinsController({
    lastWins,
    topWins,
    playersClient,
    topActualWins,
})

try {
    const srv = await server({ app, nodeEnv })
    await srv.listen(httpOpts)
    // await amqp({ channel: rbChannel, app, winsManager })

    await winsConsumer.bindChannel(rbChannel)
    await winsConsumer.listen()

    app.logger.warn(`http-server listening on port ${httpOpts.port}`)
} catch (err) {
    app.logger.fatal(err)
}
