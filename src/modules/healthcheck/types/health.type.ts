import { MemUsage } from '../../../utils/memory-usage'

export type HealthStatus = 'fail' | 'ok' | 'check'

type CommonInfo = {
    status: HealthStatus
    name?: string
    serviceName?: string
    lastChecked?: string
    reason?: string
}

export type HealthInfo = CommonInfo & {
    details?: {
        memory?: MemUsage
        dependencies: CommonInfo[]
    }
}
