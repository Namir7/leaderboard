import Redis from 'ioredis'

type Container = {
    instance: Redis
}

export class RedisService {
    private instance: Redis

    constructor(container: Container) {
        this.instance = container.instance
    }

    async getKeys(pattern: string): Promise<string[]> {
        const keys = await this.instance.keys(`${pattern}*`)

        return keys
    }
}
