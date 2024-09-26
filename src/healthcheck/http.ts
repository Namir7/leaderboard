import type { Axios } from 'axios'
import { IServiceHealth } from './IServiceHealth'

export class HttpServiceHealth implements IServiceHealth {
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
                status,
                reason,
                url,
                details,
                serviceName,
            }
        } catch (e) {
            return { status: 'fail', reason: e.message, url, serviceName: '-' }
        }
    }
}
