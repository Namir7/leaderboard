import { appConfig } from './includes/app.config.js'
import { clientsConfig } from './includes/clients.config.js'
import { messageBrokerConfig } from './includes/messages-broker.config.js'
import { redisConfig } from './includes/redis.config.js'
import { rmqConfig } from './includes/rmq.config.js'
import { winsConfig } from './includes/wins.config.js'

export const config = {
    app: appConfig,
    redis: redisConfig,
    rmq: rmqConfig,
    wins: winsConfig,
    clients: clientsConfig,
    messageBroker: messageBrokerConfig,
}

export type Config = typeof config
