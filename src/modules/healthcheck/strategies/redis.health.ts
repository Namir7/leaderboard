import Redis from 'ioredis'
import { CheckHealth } from '../interfaces/healthcheck.interface'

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
            status: this.redis.status === 'ready' ? 'ok' : 'fail',
        }
    }
}
