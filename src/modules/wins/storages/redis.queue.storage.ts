import Redis from 'ioredis'
import { Queue } from '../interfaces/handlers/queue.interface'

type Container = {
    prefix: string
    redis: Redis
    options: {
        capacity: number
    }
}

export class RedisQueueStorage<Entry = any> implements Queue<Entry> {
    public capacity: number

    private prefix: string
    private redis: Redis

    constructor(container: Container) {
        this.prefix = container.prefix
        this.capacity = container.options.capacity
        this.redis = container.redis
    }

    async push(entry: Entry, currency: string) {
        const source = this.source(currency)

        await this.redis.lpush(source, JSON.stringify(entry))
    }

    async pop(currency: string) {
        const source = this.source(currency)

        await this.redis.lpop(source)
    }

    async getAll(currency: string) {
        const source = this.source(currency)
        const itemsStr = await this.redis.lrange(source, 0, -1)
        const result: Entry[] = itemsStr.map(str => JSON.parse(str))

        return result
    }

    async length(currency: string) {
        const source = this.source(currency)
        const length = await this.redis.llen(source)

        return length
    }

    private source(currency: string): string {
        return this.prefix + currency.toLowerCase()
    }
}
