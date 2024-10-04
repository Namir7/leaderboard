import { Config } from '../../config/config.js'
import { AmqpModule } from '../../packages/amqp/amqp.module.js'
import httpClient from '../../packages/http-client/axios.js'
import { RedisModule } from '../../packages/redis/redis.module.js'
import { HealthController } from './health.controller.js'
import { HealthService } from './health.service.js'
import { AmqpHealth } from './strategies/amqp.health.js'
import { HttpHealth } from './strategies/http.health.js'
import { RedisHealth } from './strategies/redis.health.js'

export type HealthModule = {
    controller: HealthController
}

type Deps = {
    config: Config
    amqp: AmqpModule
    redis: RedisModule
}

export const healthModule = ({ config, redis, amqp }: Deps): HealthModule => {
    const usersHttpClient = httpClient(config.clients.users)

    const health = new HealthService({
        dependencies: [
            {
                name: 'rabbitmq',
                instance: new AmqpHealth({ amqp: amqp.connection }),
            },
            {
                name: 'redis',
                instance: new RedisHealth({ redis: redis.instance }),
            },
            {
                name: 'usersHealth',
                instance: new HttpHealth(usersHttpClient),
            },
        ],
    })

    const controller = new HealthController({ health })

    return { controller }
}
