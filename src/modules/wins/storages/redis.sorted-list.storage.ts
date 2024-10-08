import Redis from 'ioredis'
import { SortedList } from '../interfaces/handlers/sorted-list.interface'

type Container = {
    prefix: string
    redis: Redis
    options: {
        capacity: number
    }
}

export class RedisSortedListStorage<Entry = any> implements SortedList<Entry> {
    public capacity: number

    private prefix: string
    private redis: Redis

    constructor(container: Container) {
        this.prefix = container.prefix
        this.redis = container.redis
        this.capacity = container.options.capacity
    }

    async add(score: number, entry: Entry, currency: string) {
        const source = this.source(currency)

        await this.redis.zadd(source, 'NX', score, JSON.stringify(entry))
    }

    async length(currency: string) {
        const source = this.source(currency)
        const length = await this.redis.zcard(source)

        return length
    }

    async lastItem(currency: string) {
        const source = this.source(currency)

        const [lastElement] = await this.redis.zrangebyscore(source, '-inf', '+inf', 'LIMIT', 0, 1)
        const entry: Entry = JSON.parse(lastElement || null)

        return entry
    }

    async trim(start: number, end: number, currency: string) {
        const source = this.source(currency)

        await this.redis.zremrangebyrank(source, start, -(end + 1))
    }

    async getAll(currency: string): Promise<Entry[]> {
        const source = this.source(currency)

        const setStr = await this.redis.zrevrange(source, 0, -1)
        const result: Entry[] = setStr.map(str => JSON.parse(str))

        return result
    }

    private source(currency: string): string {
        return this.prefix + currency.toLowerCase()
    }
}
