import { ClientsConfig } from '../../config/includes/clients.config.js'
import httpClient from '../../packages/http-client/axios.js'
import { RedisModule } from '../../packages/redis/redis.module.js'
import { MessageBrokerModule } from '../message-broker/message-broker.module.js'
import { HealthController } from './health.controller.js'
import { HealthService } from './health.service.js'
import { AmqpHealth } from './strategies/amqp.health.js'
import { HttpHealth } from './strategies/http.health.js'
import { RedisHealth } from './strategies/redis.health.js'

export type HealthcheckModule = {
    controller: HealthController
}

type Deps = {
    config: ClientsConfig
    messageBroker: MessageBrokerModule
    redis: RedisModule
}

export const healthcheckModule = ({ config, messageBroker, redis }: Deps): HealthcheckModule => {
    const usersHttpClient = httpClient(config.users)
    // const gamesHttpClient = httpClient(config.games)

    const health = new HealthService({
        dependencies: [
            {
                name: 'rabbitmq',
                instance: new AmqpHealth({ messageBroker: messageBroker.broker }),
            },
            {
                name: 'redis',
                instance: new RedisHealth({ redis: redis.instance }),
            },
            {
                name: 'usersHealth',
                instance: new HttpHealth(usersHttpClient),
            },
            // { name: 'games', instance: new HttpHealthcheck(gamesHttpClient) },
        ],
    })

    const controller = new HealthController({ health })

    return { controller }
}
