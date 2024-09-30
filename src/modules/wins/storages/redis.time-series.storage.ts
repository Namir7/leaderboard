import Redis from 'ioredis'
import { TimeSeries } from '../interfaces/handlers/time-series.interface'

type Container = {
    redis: Redis
    prefix: string
    options: {
        retention: number
        bucketSize: number
    }
}

export class RedisTimeSeriesStorage<Entry = any> implements TimeSeries<Entry> {
    public capacity: number
    public retention: number

    private redis: Redis
    private prefix: string

    private bucketSize: number

    constructor(container: Container) {
        this.redis = container.redis
        this.prefix = container.prefix
        this.retention = container.options.retention
        this.bucketSize = container.options.bucketSize

        if (container.options.bucketSize > container.options.retention) {
            throw new Error('Error while init RedisTimeSeriesStorage: retention size should by highter then bucketSize')
        }

        this.capacity = this.retention / this.bucketSize
    }

    async set(timestamp: number, entry: Entry, currency: string) {
        const source = this.source(currency)
        const bucket = this.bucket(timestamp)

        await this.redis.zremrangebyscore(source, bucket, bucket)
        await this.redis.zadd(source, 'NX', bucket, JSON.stringify(entry))
    }

    async get(timestamp: number, currency: string) {
        const source = this.source(currency)
        const bucket = this.bucket(timestamp)

        const res = await this.redis.zrangebyscore(source, bucket, bucket, 'LIMIT', 0, 1)

        const [entry] = res

        return JSON.parse(entry || null) as Entry
    }

    async removeMany(upperTimestamp: number, currency: string) {
        const source = this.source(currency)
        const bucket = this.bucket(upperTimestamp)

        await this.redis.zremrangebyscore(source, 0, bucket)
    }

    async aggregateMax(map: (entry: Entry) => number, currency: string) {
        const source = this.source(currency)

        const entriesStr = await this.redis.zrange(source, 0, -1)
        const entries: Entry[] = entriesStr.map(str => JSON.parse(str))

        const target: number[] = entries.map(map)

        return Math.max(...target)
    }

    async max(map: (entry: Entry) => number, currency: string) {
        const source = this.source(currency)

        const entriesStr = await this.redis.zrange(source, 0, -1)
        const entries: Entry[] = entriesStr.map(str => JSON.parse(str))

        const max = entries.reduce((max, current) => (map(current) > (max ? map(max) : 0) ? current : max), null)

        return max
    }

    async bucketsLength(currency: string) {
        const source = this.source(currency)
        const length = await this.redis.zcard(source)

        return length
    }

    private bucket(timestamp: number) {
        return timestamp / this.bucketSize | 0
    }

    private source(currency: string): string {
        return this.prefix + currency.toLowerCase()
    }
}
