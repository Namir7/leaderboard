import { IGamesClient } from '../interfaces/games-client.interface.js'
import { RedisService } from '../../../packages/redis/redis.service.js'
import { TGame } from '../types/game.type.js'

type Container = {
    client: IGamesClient
    // TODO: make generic ( redis, postgres... )
    redis: RedisService
    prefixes: {
        topWins: string
        lastWins: string
        topActualWins: string
    }
}

export class GamesService {
    private client: IGamesClient
    private redis: RedisService

    private topWinsPrefix: string
    private lastWinsPrefix: string
    private topActualWinsPrefix: string

    constructor(container: Container) {
        this.client = container.client
        this.redis = container.redis
    }

    async syncGames() {
        /* Top Wins */
        const topWinsKeys = await this.redis.instance.keys(
            `${this.topWinsPrefix}*`,
        )
        /* eslint-disable-next-line */
        for (const source of topWinsKeys) {
            await this.updateSortedSet(source, this.mapGame.bind(this))
        }

        /* Last Wins */
        const lastWinsKeys = await this.redis.instance.keys(
            `${this.lastWinsPrefix}*`,
        )

        /* eslint-disable-next-line */
        for (const source of lastWinsKeys) {
            await this.updateList(source, this.mapGame.bind(this))
        }

        /* Top Actual Wins */
        const topActualWins = await this.redis.instance.keys(
            `${this.topActualWinsPrefix}*`,
        )
        /* eslint-disable-next-line */
        for (const source of topActualWins) {
            await this.updateSortedSet(source, this.mapGame.bind(this))
        }
    }

    private mapGame(current: TGame): Promise<TGame> {
        const updated = this.client.getGame(current.id)

        return { ...current, ...updated }
    }

    private async updateSortedSet(
        source: string,
        mapper: (entry: TGame) => TGame | Promise<TGame>,
    ) {
        const data = await this.redis.instance.zrevrange(
            source,
            0,
            -1,
            'WITHSCORES',
        )

        const entries = data
            .filter((_, i) => (i + 1) % 2 === 1)
            .map(str => JSON.parse(str))

        const scores = data
            .filter((_, i) => (i + 1) % 2 === 0)
            .map(str => Number(str))

        await this.redis.instance.del(source)

        for (let i = 0; i < entries.length; i += 1) {
            const entry = entries[i]
            const score = scores[i]

            const updated = await mapper(entry)
            await this.redis.instance.zadd(
                source,
                'NX',
                score,
                JSON.stringify(updated),
            )
        }
    }

    private async updateList(
        source: string,
        mapper: (entry: TGame) => TGame | Promise<TGame>,
    ) {
        const data = await this.redis.instance.lrange(source, 0, -1)
        const entries = data.map(str => JSON.parse(str))

        await this.redis.instance.del(source)

        /* eslint-disable-next-line */
        for (const entry of entries) {
            const updated = await mapper(entry)

            await this.redis.instance.lpush(source, JSON.stringify(updated))
        }
    }
}
