import { day, hour } from '../../common/time.js'
import { LoggerModule } from '../../packages/logger/logger.module.js'
import { RedisModule } from '../../packages/redis/redis.module.js'
import { PlayersModule } from '../players/players.module.js'
import { LastWinsService } from './services/last-wins.service.js'
import { TopActualWinsService } from './services/top-actual-wins.service.js'
import { TopWinsService } from './services/top-wins.service.js'
import { RedisQueueStorage } from './storages/redis.queue.storage.js'
import { RedisSortedListStorage } from './storages/redis.sorted-list.storage.js'
import { RedisTimeSeriesStorage } from './storages/redis.time-series.storage.js'
import { WinsConsumer } from './wins.consumer.js'
import { WinsController } from './wins.controller.js'

export type WinsModule = {
    controller: WinsController
    consumer: WinsConsumer
}

type Deps = {
    queue: string
    redis: RedisModule
    logger: LoggerModule
    players: PlayersModule
}

const sortedListPrefix = 'leaderboard_top_wins_'
const queuePrefix = 'leaderboard_last_wins_'
const timeSeriesPrefix = 'leaderboard_top_recent_wins_'

const retention = day
const bucketSize = hour

export const winsModule = ({ logger, queue, players, redis }: Deps): WinsModule => {
    const redisSortedListPrefix = new RedisSortedListStorage({
        options: { capacity: 100 },
        prefix: sortedListPrefix,
        redis: redis.instance,
    })

    const redisQueueStorage = new RedisQueueStorage({
        options: { capacity: 100 },
        prefix: queuePrefix,
        redis: redis.instance,
    })

    const redisTimeSeriesStorage = new RedisTimeSeriesStorage({
        prefix: timeSeriesPrefix,
        redis: redis.instance,
        options: {
            retention,
            bucketSize,
        },
    })

    const topWins = new TopWinsService({ storage: redisSortedListPrefix })
    const lastWins = new LastWinsService({ storage: redisQueueStorage })
    const topActualWins = new TopActualWinsService({ storage: redisTimeSeriesStorage })

    const controller = new WinsController({
        playersClient: players.client,
        topWins,
        lastWins,
        topActualWins,
    })

    const consumer = new WinsConsumer({
        logger: logger.instance,
        queue,
        topWins,
        lastWins,
        topActualWins,
    })

    return { controller, consumer }
}
