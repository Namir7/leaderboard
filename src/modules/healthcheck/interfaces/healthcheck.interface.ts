import { HealthDepResponse } from '../types/health.type'

export interface CheckHealth {
    getHealth(): Promise<HealthDepResponse> | HealthDepResponse
}
