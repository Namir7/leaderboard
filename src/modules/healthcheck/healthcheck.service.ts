import { CheckHealth } from './interfaces/healthcheck.interface.js'

type Container = {
    dependencies: {
        name: string
        instance: CheckHealth
    }[]
}

export class HealthcheckService implements CheckHealth {
    private dependencies: {
        name: string
        instance: CheckHealth
    }[]

    // usersHealth: CheckHealth
    // gamesHealth: CheckHealth
    // rabbitHealth: CheckHealth

    constructor(container: Container) {
        this.dependencies = container.dependencies
    }

    async getHealth() {
        const dependencies = await Promise.all(this.dependencies.map(async ({ name, instance }) => ({
            name,
            ...await instance.getHealth(),
        })))

        const status = this.getDepsStatus(dependencies.map(({ status }) => status))
        const reason = this.getDepsReason(dependencies)
        return {
            serviceName: 'win-event-consumer',
            lastChecked: new Date(),
            status,
            reason,
            details: {
                memory: process.memoryUsage,
                dependencies,
            },
        }
    }

    private getDepsStatus(statuses: string[]) {
        return ['fail', 'check', 'ok'].find(val => statuses.includes(val))
    }

    private getDepsReason(responses: { name: string, status: string, reason: string }[]) {
        return responses.filter(dep => dep.status !== 'ok')
            .map(dep => `${dep.name} (${dep.status}): ${dep.reason}`)
            .join('; ')
    }
}
