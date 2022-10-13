import { http as httpOpts, rb as rbOpts, gameServiceConfig, userServiceConfig, logLevel, winnersConfig } from './config.js'
import { App } from './app/implementation/index.js'
import logger from './app/packages/logger/pino.js'
import server from './http/index.js'
import httpClient from './app/packages/httpClient/axios.js'
import { TopWinnersRepository } from './app/implementation/repository/topWinners.js'
import { LastWinnersAggregate } from './app/implementation/aggregates/lastWinnersAggregate.js'
import { PlayersController } from './app/implementation/controllers/players.js'
import { PlayersService } from './app/implementation/infra/httpClient/players.js'
import { GamesService } from './app/implementation/infra/httpClient/games.js'
import { GamesController } from './app/implementation/controllers/games.js'
import { NotificationsService } from './app/implementation/infra/amqpClient/notifications.js'
import rabbitMq from './app/packages/messageBroker/rabbitMq.js'
import amqp from './amqp/index.js'

const pino = logger({ logLevel })

const axiosGames = httpClient(gameServiceConfig)
const axiosUsers = httpClient(userServiceConfig)
const rbChannel = await rabbitMq({
    AMQP_URL: `amqp://${rbOpts.username}:${rbOpts.password}@${rbOpts.hostname}:${rbOpts.port}`,
})

const playersService = new PlayersService({ axios: axiosUsers })
const gamesService = new GamesService({ axios: axiosGames })
const notificationsService = new NotificationsService({ channel: rbChannel, log: pino })

const topWinnersAggregate = TopWinnersRepository.get()
const lastWinnersAggregate = new LastWinnersAggregate()

const playersController = new PlayersController({ service: playersService })
const gamesController = new GamesController({ service: gamesService })

const app = new App({
    topWinnersAggregate,
    lastWinnersAggregate,
    playersController,
    gamesController,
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
