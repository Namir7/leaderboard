import { HealthService } from './health.service'

type Container = {
    health: HealthService
}

export class HealthController {
    private health: HealthService

    constructor(container: Container) {
        this.health = container.health
    }

    async getHealth() {
        const health = await this.health.getHealth()

        console.log('health: ', JSON.stringify(health))

        return health
    }
}
