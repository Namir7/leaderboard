import Redis from 'ioredis'
import { CheckHealth } from '../interfaces/healthcheck.interface'
import { HealthStatus } from '../types/health.type'

type Container = {
    redis: Redis
}

export class RedisHealth implements CheckHealth {
    private redis: Redis

    constructor(container: Container) {
        this.redis = container.redis
    }

    getHealth() {
        return {
            name: 'redis',
            status: this.redis.status === 'ready' ? 'ok' : 'fail' as HealthStatus,
        }
    }
}
