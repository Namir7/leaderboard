import { appConfig } from './includes/app.config.js'
import { clientsConfig } from './includes/clients.config.js'
import { messageBrokerConfig } from './includes/messages-broker.config.js'
import { notificationsConfig } from './includes/notifications.config.js'
import { redisConfig } from './includes/redis.config.js'
import { rmqConfig } from './includes/rmq.config.js'
import { winsConfig } from './includes/wins.config.js'

export const config = {
    app: appConfig,
    redis: redisConfig,
    rmq: rmqConfig,
    messageBroker: messageBrokerConfig,
    clients: clientsConfig,
    wins: winsConfig,
    notifications: notificationsConfig,
}

export type Config = typeof config
