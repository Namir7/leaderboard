import { WinsConfig } from '../../config/includes/wins.config'
import { RedisService } from '../../packages/redis/redis.service'
import { IPlayersClient } from '../players/players.interface'
import { winResponseFactory, WinResponseFactory } from './factories/win-response.factory.js'
import { LastWinsService } from './services/last-wins.service'
import { TopActualWinsService } from './services/top-actual-wins.service'
import { TopWinsService } from './services/top-wins.service'
import { WinResponse } from './types/win-reponse.type.js'

type Container = {
    topWins: TopWinsService
    lastWins: LastWinsService
    topActualWins: TopActualWinsService

    playersClient: IPlayersClient

    // TODO: remove
    redis: RedisService
    config: WinsConfig
}

export class WinsController {
    private topWins: TopWinsService
    private lastWins: LastWinsService
    private topActualWins: TopActualWinsService

    private response: WinResponseFactory
    private redis: RedisService
    private config: WinsConfig

    constructor(container: Container) {
        this.topWins = container.topWins
        this.lastWins = container.lastWins
        this.topActualWins = container.topActualWins

        this.response = winResponseFactory(container.playersClient)
        this.redis = container.redis
        this.config = container.config
    }

    async getTopWins(currency: string): Promise<WinResponse[]> {
        const wins = await this.topWins.get(currency)
        const winsFormatted = await Promise.all(wins.map(({ payload }) => this.response(payload)))

        return winsFormatted
    }

    async getLastWins(currency: string): Promise<WinResponse[]> {
        const wins = await this.lastWins.get(currency)
        const winsFormatted = await Promise.all(wins.map(({ payload }) => this.response(payload)))

        return winsFormatted
    }

    async getTopActualWin(currency: string): Promise<WinResponse> {
        const win = await this.topActualWins.get(currency)
        const winFormatted = win && await this.response(win.payload)

        return winFormatted
    }

    /** @deprecated */
    async getTopActualWinAmount(): Promise<Record<string, {
        value: number,
        timestamp: number
    }>> {
        const currencies = await this.getRecordedCurrencies(
            this.config.topActualWins.redisPrefix,
        )

        const map: Record<string, {
            value: number
            timestamp: number
        }> = {}

        /* eslint-disable-next-line */
        for (const currency of currencies) {
            const entry = await this.topActualWins.get(currency)

            map[currency] = {
                value: entry.amount,
                timestamp: entry.payload.timestamp,
            }
        }

        return map
    }

    private async getRecordedCurrencies(pattern: string): Promise<string[]> {
        const recorded = await this.redis.getKeys(pattern)

        return recorded.map(key => {
            const splitted = key.split('_')
            return splitted[splitted.length - 1]?.toUpperCase()
        })
    }
}
