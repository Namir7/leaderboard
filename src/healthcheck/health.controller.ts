import { Healthchecker } from './Healthchecker'

type Container = {
    health: Healthchecker
}

export class HealthController {
    private health: Healthchecker

    constructor(container: Container) {
        this.health = container.health
    }

    getHealth() {
        return this.health.getHealth()
    }
}
