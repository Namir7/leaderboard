import { appConfig } from './includes/app.config.js'
import { dbConfig } from './includes/db.config.js'
import { clientsConfig } from './includes/clients.config.js'
import { messageBrokerConfig } from './includes/messages-broker.config.js'
import { redisConfig } from './includes/redis.config.js'
import { rmqConfig } from './includes/rmq.config.js'
import { winsConfig } from './includes/wins.config.js'
import { notificationsConfig } from './includes/notifications.config.js'

export const config = {
    app: appConfig,
    db: dbConfig,
    redis: redisConfig,
    rmq: rmqConfig,
    wins: winsConfig,
    clients: clientsConfig,
    messageBroker: messageBrokerConfig,
    notifications: notificationsConfig,
}

export type Config = typeof config
