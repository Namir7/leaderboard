import { HealthcheckService } from './healthcheck.service'

type Container = {
    health: HealthcheckService
}

export class HealthController {
    private health: HealthcheckService

    constructor(container: Container) {
        this.health = container.health
    }

    getHealth() {
        return this.health.getHealth()
    }
}
