import Redis from 'ioredis'
import { WinsManager } from './wins-storage/winsManager.js'
import { NotificationsService } from './notifications/notifications.client.js'
import { PlayersClient } from './players/players.client.js'
import httpClient from './packages/http-client/axios.js'
import createLogger from './packages/logger/pino.js'
import { createChannel } from './packages/rmq/rmq.package.js'
import knexConfig from './wins-storage/knexConfig.js'
import knexConnect from './wins-storage/knexConnect.js'
import { WinsDBManager } from './wins-storage/winsDBManager.js'
import * as opts from './config.js'
import { LastWinsService } from './wins/services/last-wins.service.js'
import { TopActualWinsService } from './wins/services/top-actual-wins.service.js'
import { TopWinsService } from './wins/services/top-wins.service.js'
import { RedisQueueStorage } from './wins/storages/redis.queue.storage.js'
import { RedisSortedListStorage } from './wins/storages/redis.sorted-list.storage.js'
import { RedisTimeSeriesStorage } from './wins/storages/redis.time-series.storage.js'
import { WinsConsumer } from './wins/wins.consumer.js'
import { WinsController } from './wins/wins.controller.js'
import { day, hour } from './common/time.js'
import { HealthController } from './healthcheck/health.controller.js'
import { Healthchecker } from './healthcheck/Healthchecker.js'
import { RabbitHealth } from './healthcheck/rabbitmq.js'
import { HttpServiceHealth } from './healthcheck/http.js'

const { http: httpOpts, rb: rbOpts, gameServiceConfig, userServiceConfig, logLevel, nodeEnv } = opts
export const logger = createLogger({ logLevel })

const axiosGames = httpClient(gameServiceConfig)
const axiosUsers = httpClient(userServiceConfig)
let rbChannel
try {
    rbChannel = await createChannel({
        host: rbOpts.host,
        port: rbOpts.port,
        user: rbOpts.username,
        pass: rbOpts.password,
    })
} catch (e) {
    logger.error('problem with rabbitmq')
    logger.error(e)
    process.exit(1)
}

const playersClient = new PlayersClient({ axios: axiosUsers, logger })
const notificationsService = new NotificationsService({ channel: rbChannel, logger })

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
const bucketSize = hour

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

export const winsConsumer = new WinsConsumer({
    queue: 'win-event-consumer-queue-1',
    logger,
    topWins,
    lastWins,
    topActualWins,
})

export const healthController = new HealthController({ health })

export const winsController = new WinsController({
    lastWins,
    topWins,
    playersClient,
    topActualWins,
})

export { httpOpts, nodeEnv, rbChannel }
