import { Config } from '../../config/config.js'
import httpClient from '../../packages/http-client/axios.js'
import { LoggerModule } from '../../packages/logger/logger.module.js'
import { RedisModule } from '../../packages/redis/redis.module.js'
import { IGamesClient } from './interfaces/games-client.interface.js'
import { GamesClient } from './clients/games.client.js'
import { GamesController } from './games.controller.js'
import { GamesService } from './services/games.service.js'

export type GamesModule = {
    controller: GamesController
    client: IGamesClient
    service: GamesService
}

type Deps = {
    config: Config
    logger: LoggerModule
    redis: RedisModule
}

export const gamesModule = ({ config, logger, redis }: Deps): GamesModule => {
    const axios = httpClient(config.clients.games)
    const client = new GamesClient({ axios, logger: logger.instance })
    const service = new GamesService({
        client,
        redis: redis.service,
        prefixes: {
            topWins: config.wins.topWins.redisPrefix,
            lastWins: config.wins.lastWins.redisPrefix,
            topActualWins: config.wins.topActualWins.redisPrefix,
        },
    })
    const controller = new GamesController({ service })

    return { client, service, controller }
}
