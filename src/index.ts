import { http as httpOpts, rb as rbOpts, gameServiceConfig, userServiceConfig, logLevel, winnersConfig } from './config.js'
import { App } from './app/index.js'
import logger from './app/packages/logger/pino.js'
import server from './http/index.js'
import httpClient from './app/packages/httpClient/axios.js'
import { CurrentWinnersController } from './app/controllers/currentWinners.js'
import { CurrentWinnersCache } from './app/memoryCache/currentWinners.js'
import { TopWinnersCache } from './app/memoryCache/topWinners.js'
import { TopWinersController } from './app/controllers/topWinners.js'
import { DaoTopWinners } from './app/models/topWinners.js'
import { PlayersController } from './app/controllers/players.js'
import { PlayersCache } from './app/memoryCache/players.js'
import { GamesCache } from './app/memoryCache/games.js'
import { PlayersService } from './app/service/players.js'
import { GamesService } from './app/service/games.js'
import { GamesController } from './app/controllers/games.js'
import { NotificationsService } from './app/service/notifications.js'
import rabbitMq from './app/packages/messageBroker/rabbitMq.js'
import amqp from './amqp/index.js'

const pino = logger({ logLevel })

const axiosGames = httpClient(gameServiceConfig)
const axiosUsers = httpClient(userServiceConfig)
// eslint-disable-next-line max-len
const rbChannel = await rabbitMq({ AMQP_URL: `amqp://${rbOpts.username}:${rbOpts.password}@${rbOpts.hostname}:${rbOpts.port}` })

const daoTopWinners = new DaoTopWinners()
const winnersMap = await daoTopWinners.init()

const currentWinnersCache = new CurrentWinnersCache(winnersConfig.countCurrentWinners)
const topWinnersCache = new TopWinnersCache({ winnersMap, limit: winnersConfig.countTopWinners })
const playersCache = new PlayersCache()
const gamesCache = new GamesCache()

const playersService = new PlayersService({ axios: axiosUsers })
const gamesService = new GamesService({ axios: axiosGames })
const notificationsService = new NotificationsService({ channel: rbChannel, log: pino })

const currentWinnersController = new CurrentWinnersController({ cache: currentWinnersCache })
const topWinnersController = new TopWinersController({ cache: topWinnersCache, dao: daoTopWinners })
const playersController = new PlayersController({ service: playersService, cache: playersCache })
const gamesController = new GamesController({ service: gamesService, cache: gamesCache })

const app = new App({
    currentWinnersController,
    topWinnersController,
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
