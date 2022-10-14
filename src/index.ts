import * as opts from './config.js'
import { App } from './app/implementation/index.js'
import logger from './app/packages/logger/pino.js'
import server from './http/index.js'
import httpClient from './app/packages/httpClient/axios.js'
import { TopWinnersRepository } from './app/implementation/repository/topWinners.js'
import { PlayersClient } from './app/implementation/infra/httpClient/players.js'
import { GamesClient } from './app/implementation/infra/httpClient/games.js'
import { NotificationsService } from './app/implementation/infra/amqpClient/notifications.js'
import rabbitMq from './app/packages/messageBroker/rabbitMq.js'
import amqp from './amqp/index.js'

const { http: httpOpts, rb: rbOpts, gameServiceConfig, userServiceConfig, logLevel } = opts
const pino = logger({ logLevel })

const axiosGames = httpClient(gameServiceConfig)
const axiosUsers = httpClient(userServiceConfig)
const rbChannel = await rabbitMq(rbOpts)

const playersClient = new PlayersClient({ axios: axiosUsers })
const gamesClient = new GamesClient({ axios: axiosGames })
const notificationsService = new NotificationsService({ channel: rbChannel, log: pino })

const topWinnersRepository = new TopWinnersRepository()

const app = new App({
    topWinnersRepository,
    playersClient,
    gamesClient,
    notificationsService,
    logger: pino,
})

try {
    const srv = await server(app)
    await srv.listen(httpOpts)
    await amqp({ channel: rbChannel, app })
    app.logger.info(`http-server listening on port ${httpOpts.port}`)
} catch (err) {
    app.logger.fatal(err)
}
