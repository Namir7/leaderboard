import { IServiceHealth } from '../../interface/IServiceHealth'

export class RabbitHealth implements IServiceHealth {
    async getHealth() {
        return { status: 'check', reason: 'not implemented' }
    }
}
