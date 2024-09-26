import { HealthController } from './health.controller.js'
import { HealthcheckService } from './healthcheck.service.js'
import { HttpHealthcheck } from './strategies/http.healthcheck.js'
import { AmqpHealthcheck } from './strategies/amqp.healthcheck.js'
import { gameServiceConfig, userServiceConfig } from '../../config.js'
import httpClient from '../../packages/http-client/axios.js'

export type HealthcheckModule = {
    controller: HealthController
}

export const healthcheckModule = (): HealthcheckModule => {
    const gamesHttpClient = httpClient(gameServiceConfig)
    const usersHttpClient = httpClient(userServiceConfig)

    const health = new HealthcheckService({
        dependencies: [
            { name: 'rabbitmq', instance: new AmqpHealthcheck() },
            { name: 'usersHealth', instance: new HttpHealthcheck(usersHttpClient) },
            { name: 'games', instance: new HttpHealthcheck(gamesHttpClient) },
        ],
    })

    const controller = new HealthController({ health })

    return { controller }
}
