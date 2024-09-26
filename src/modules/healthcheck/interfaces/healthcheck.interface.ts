import { HealthResponse } from '../types/health-response.type'

export interface CheckHealth {
    getHealth(): Promise<HealthResponse>
}
