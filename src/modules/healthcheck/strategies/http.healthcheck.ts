import { Axios } from 'axios'
import { CheckHealth } from '../interfaces/healthcheck.interface'

export class HttpHealthcheck implements CheckHealth {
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
