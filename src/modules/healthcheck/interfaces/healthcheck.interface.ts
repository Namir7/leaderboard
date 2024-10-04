import { HealthInfo } from '../types/health.type'

export interface CheckHealth {
    getHealth(): Promise<HealthInfo> | HealthInfo
}
