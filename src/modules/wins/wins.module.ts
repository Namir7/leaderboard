import { Config } from '../../config/config.js'
import { RedisModule } from '../../packages/redis/redis.module.js'
import { Messages } from '../message-broker/enums/messages.enum.js'
import { MessageBrokerModule } from '../message-broker/message-broker.module.js'
import { PlayersModule } from '../players/players.module.js'
import { winMessage } from './factories/win-message.factory.js'
import { LastWinsService } from './services/last-wins.service.js'
import { TopActualWinsService } from './services/top-actual-wins.service.js'
import { TopWinsService } from './services/top-wins.service.js'
import { RedisQueueStorage } from './storages/redis.queue.storage.js'
import { RedisSortedListStorage } from './storages/redis.sorted-list.storage.js'
import { RedisTimeSeriesStorage } from './storages/redis.time-series.storage.js'
import { WinMessageRaw } from './types/win-payload.type.js'
import { WinsController } from './wins.controller.js'

export type WinsModule = {
    controller: WinsController
    topWins: TopWinsService
    lastWins: LastWinsService
    topActualWins: TopActualWinsService
}

type Deps = {
    config: Config
    redis: RedisModule
    players: PlayersModule
    messageBroker: MessageBrokerModule
}

export const winsModule = (deps: Deps): WinsModule => {
    const { config, players, redis, messageBroker } = deps

    const redisSortedListPrefix = new RedisSortedListStorage({
        options: { capacity: config.wins.topWins.capacity },
        prefix: config.wins.topWins.redisPrefix,
        redis: redis.instance,
    })

    const redisQueueStorage = new RedisQueueStorage({
        options: { capacity: config.wins.lastWins.capacity },
        prefix: config.wins.lastWins.redisPrefix,
        redis: redis.instance,
    })

    const redisTimeSeriesStorage = new RedisTimeSeriesStorage({
        prefix: config.wins.topActualWins.redisPrefix,
        redis: redis.instance,
        options: {
            retention: config.wins.topActualWins.retention,
            bucketSize: config.wins.topActualWins.bucketSize,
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
        // TODO: remove
        redis: redis.service,
        config: config.wins,
    })

    messageBroker.consumer.registerResolver<WinMessageRaw>(
        config.messageBroker.wins.name,
        Messages.PLAYER_WIN,
        async (raw: WinMessageRaw) => {
            const message = winMessage(raw)

            await topWins.process(message)
            await lastWins.process(message)
            await topActualWins.process(message)
        },
    )

    return {
        controller,
        topWins,
        lastWins,
        topActualWins,
    }
}
