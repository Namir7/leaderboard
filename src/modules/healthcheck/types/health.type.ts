import { MemUsage } from '../../../utils/memory-usage'

export type HealthStatus = 'fail' | 'ok' | 'check'

// TODO: make same type - HealthInfo and HealthDepResponse
export type HealthDepResponse = {
    status: string
    name?: string
    serviceName?: string
    reason?: string
    url?: string
}

export type HealthInfo = {
    serviceName: string
    status: string
    lastChecked: string
    reason: string
    details: {
        memory: MemUsage
        dependencies: HealthDepResponse[]
    }
}
