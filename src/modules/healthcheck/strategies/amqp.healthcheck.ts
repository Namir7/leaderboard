import { CheckHealth } from '../interfaces/healthcheck.interface'

export class AmqpHealthcheck implements CheckHealth {
    async getHealth() {
        return { status: 'check', reason: 'not implemented' }
    }
}
