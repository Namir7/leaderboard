import * as opts from './config.js'
import { App } from './app/index.js'
import logger from './app/packages/logger/pino.js'
import server from './http/index.js'
import httpClient from './app/packages/httpClient/axios.js'
import { PlayersClient } from './app/implementation/infra/httpClient/players.js'
import { GamesClient } from './app/implementation/infra/httpClient/games.js'
import { NotificationsService } from './app/implementation/infra/amqpClient/notifications.js'
import rabbitMq from './app/packages/messageBroker/rabbitMq.js'
import amqp from './amqp/index.js'
import { HttpServiceHealth } from './app/implementation/healthcheck/http.js'
import { RabbitHealth } from './app/implementation/healthcheck/rabbitmq.js'
import { Healthchecker } from './app/implementation/healthcheck/Healthchecker.js'
import { WinsManager } from './app/implementation/aggregates/winsManager.js'
import { WinsDBManager } from './storage/winsStorage/winsDBManager.js'
import knexConfig from './storage/winsStorage/knexConfig.js'
import knexConnect from './storage/winsStorage/knexConnect.js'

const { http: httpOpts, rb: rbOpts, gameServiceConfig, userServiceConfig, logLevel, storagePath, winnersConfig, nodeEnv } = opts
const pino = logger({ logLevel })

const axiosGames = httpClient(gameServiceConfig)
const axiosUsers = httpClient(userServiceConfig)
let rbChannel
try {
    rbChannel = await rabbitMq(rbOpts)
} catch (e) {
    pino.error('problem with rabbitmq')
    pino.error(e)
    process.exit(1)
}

const playersClient = new PlayersClient({ axios: axiosUsers })
const gamesClient = new GamesClient({ axios: axiosGames })
const notificationsService = new NotificationsService({ channel: rbChannel, logger: pino })

const dbProvider = knexConnect(knexConfig.connection)

const winsStorage = new WinsDBManager(dbProvider)
const winsManager = new WinsManager(winsStorage)

const usersHealth = new HttpServiceHealth(axiosUsers)
const gamesHealth = new HttpServiceHealth(axiosGames)
const rabbitHealth = new RabbitHealth()
const health = new Healthchecker({
    usersHealth,
    gamesHealth,
    rabbitHealth,
})

const app = new App({
    playersClient,
    gamesClient,
    notificationsService,
    logger: pino,
    config: {
        storagePath,
        winnersConfig,
    },
    health,
})

try {
    const srv = await server({ app, nodeEnv })
    await srv.listen(httpOpts)
    await amqp({ channel: rbChannel, app, winnersConfig, winsManager })
    app.logger.warn(`http-server listening on port ${httpOpts.port}`)
} catch (err) {
    app.logger.fatal(err)
}
