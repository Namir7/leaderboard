import { HealthController } from './health.controller.js'
import { HealthcheckService } from './healthcheck.service.js'
import { HttpHealthcheck } from './strategies/http.healthcheck.js'
import { AmqpHealthcheck } from './strategies/amqp.healthcheck.js'
import httpClient from '../../packages/http-client/axios.js'
import { ClientsConfig } from '../../config/includes/clients.config.js'

export type HealthcheckModule = {
    controller: HealthController
}

type Deps = {
    config: ClientsConfig
}

export const healthcheckModule = ({ config }: Deps): HealthcheckModule => {
    const gamesHttpClient = httpClient(config.games)
    const usersHttpClient = httpClient(config.users)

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
