import { Axios } from 'axios'
import { CheckHealth } from '../interfaces/healthcheck.interface'
import { HealthStatus } from '../types/health.type'

export class HttpHealth implements CheckHealth {
    private axios: Axios

    constructor(axios: Axios) {
        this.axios = axios
    }

    async getHealth() {
        const url = this.axios.defaults.baseURL
        try {
            const { data } = await this.axios.get('/healthcheck')
            const { status, reason, details, serviceName = '-' } = data
            return {
                status: status as HealthStatus,
                serviceName,
                reason,
                details,
                url,
            }
        } catch (e) {
            return { status: 'fail' as HealthStatus, reason: e.message, url, serviceName: '-' }
        }
    }
}
