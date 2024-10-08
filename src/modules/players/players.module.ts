import { Config } from '../../config/config.js'
import httpClient from '../../packages/http-client/axios.js'
import { LoggerModule } from '../../packages/logger/logger.module'
import { PlayersClientMock } from './player.client.mock.js'
import { PlayersClient } from './players.client.js'
import { IPlayersClient } from './players.interface.js'

export type PlayersModule = {
    client: IPlayersClient
}

type Deps = {
    config: Config
    logger: LoggerModule
}

export const playersModule = ({ logger, config }: Deps): PlayersModule => {
    let client: IPlayersClient

    if (config.clients.users.mock) {
        client = new PlayersClientMock()
    } else {
        const axios = httpClient(config.clients.users)
        client = new PlayersClient({ axios, logger: logger.instance })
    }

    return { client }
}
