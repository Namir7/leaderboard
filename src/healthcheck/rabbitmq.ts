import { IServiceHealth } from './IServiceHealth.js'

export class RabbitHealth implements IServiceHealth {
    async getHealth() {
        return { status: 'check', reason: 'not implemented' }
    }
}
