import { PlayersClient } from './players.client.js'
import httpClient from '../../packages/http-client/axios.js'
import { LoggerModule } from '../../packages/logger/logger.module'
import { ExternalClientConfig } from '../../config/includes/clients.config.js'

export type PlayersModule = {
    client: PlayersClient
}

type Deps = {
    config: ExternalClientConfig
    logger: LoggerModule
}

export const playersModule = ({ logger, config }: Deps): PlayersModule => {
    const axios = httpClient(config)

    const client = new PlayersClient({ axios, logger: logger.instance })

    return { client }
}
