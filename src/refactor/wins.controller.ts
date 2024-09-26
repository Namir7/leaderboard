import { PlayersClient } from '../app/implementation/infra/httpClient/players'
import { LastWinsService } from './services/last-wins.service'
import { TopWinsService } from './services/top-wins.service'
import { WinResponse } from './types/win-reponse.type.js'
import { winResponseFactory, WinResponseFactory } from './factories/win-response.factory.js'
import { TopActualWinsService } from './services/top-actual-wins.service'

type Container = {
    topWins: TopWinsService
    lastWins: LastWinsService
    topActualWins: TopActualWinsService

    playersClient: PlayersClient
}

export class WinsController {
    private topWins: TopWinsService
    private lastWins: LastWinsService
    private topActualWins: TopActualWinsService

    private response: WinResponseFactory

    constructor(container: Container) {
        this.topWins = container.topWins
        this.lastWins = container.lastWins
        this.topActualWins = container.topActualWins

        this.response = winResponseFactory(container.playersClient)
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

    async getTopActualWins() {
        const currencies = ['RUB']

        const map: Record<string, {
            value: number
            timestamp: number
        }> = {}

        /* eslint-disable-next-line */
        for (const currency of currencies) {
            const amount = await this.topActualWins.get(currency)

            map[currency] = {
                value: amount,
                timestamp: new Date().valueOf(),
            }
        }

        return map
    }
}
