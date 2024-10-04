import { AmqpConnection } from '../../../packages/amqp/amqp-connection'
import { CheckHealth } from '../interfaces/healthcheck.interface'
import { HealthStatus } from '../types/health.type'

type Container = {
    amqp: AmqpConnection
}

export class AmqpHealth implements CheckHealth {
    private amqp: AmqpConnection

    constructor(container: Container) {
        this.amqp = container.amqp
    }

    getHealth() {
        return {
            name: 'amqp',
            status: this.amqp.isConnected ? 'ok' : 'fail' as HealthStatus,
        }
    }
}
