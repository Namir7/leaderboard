import { PlayersClient } from './players.client.js'
import httpClient from '../../packages/http-client/axios.js'
import { userServiceConfig } from '../../config.js'
import { LoggerModule } from '../../packages/logger/logger.module'

export type PlayersModule = {
    client: PlayersClient
}

type Deps = {
    logger: LoggerModule
}

export const playersModule = ({ logger }: Deps): PlayersModule => {
    const axios = httpClient(userServiceConfig)

    const client = new PlayersClient({ axios, logger: logger.instance })

    return { client }
}
