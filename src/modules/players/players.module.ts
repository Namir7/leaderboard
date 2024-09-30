import { PlayersClient } from './players.client.js'
import httpClient from '../../packages/http-client/axios.js'
import { LoggerModule } from '../../packages/logger/logger.module'
import { ExternalClientConfig } from '../../config/includes/clients.config.js'
import { IPlayersClient } from './players.interface.js'
import { PlayersClientMock } from './player.client.mock.js'

export type PlayersModule = {
    client: IPlayersClient
}

type Deps = {
    config: ExternalClientConfig
    logger: LoggerModule
}

export const playersModule = ({ logger, config }: Deps): PlayersModule => {
    let client: IPlayersClient

    if (config.mock) {
        client = new PlayersClientMock()
    } else {
        const axios = httpClient(config)
        client = new PlayersClient({ axios, logger: logger.instance })
    }

    return { client }
}
