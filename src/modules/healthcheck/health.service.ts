import { memoryUsage } from '../../utils/memory-usage.js'
import { CheckHealth } from './interfaces/healthcheck.interface.js'
import { HealthInfo, HealthStatus } from './types/health.type.js'

type Container = {
    dependencies: {
        name: string
        instance: CheckHealth
    }[]
}

export class HealthService {
    private dependencies: {
        name: string
        instance: CheckHealth
    }[]

    constructor(container: Container) {
        this.dependencies = container.dependencies
    }

    async getHealth(): Promise<HealthInfo> {
        const dependencies = await Promise.all(this.dependencies.map(async ({ name, instance }) => ({
            name,
            ...await instance.getHealth(),
        })))

        const status = this.getDepsStatus(dependencies.map(({ status }) => status))
        const reason = this.getDepsReason(dependencies)
        return {
            serviceName: 'win-event-consumer',
            lastChecked: new Date().toLocaleString(),
            status: status as HealthStatus,
            reason,
            details: {
                memory: memoryUsage(),
                dependencies,
            },
        }
    }

    /* eslint-disable-next-line class-methods-use-this */
    private getDepsStatus(statuses: string[]) {
        return ['fail', 'check', 'ok'].find(val => statuses.includes(val))
    }

    /* eslint-disable-next-line class-methods-use-this */
    private getDepsReason(responses: HealthInfo[]) {
        return responses.filter(dep => dep.status !== 'ok')
            .map(dep => `${dep.name} (${dep.status}): ${dep.reason}`)
            .join('; ')
    }
}
