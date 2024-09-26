import { type Redis } from 'ioredis'

interface Storage {
    //
}

type Container = {
    redis: Redis
}

export class RedisStorage implements Storage {
    private client: Redis

    constructor(container: Container) {
        this.client = container.redis
    }
}
