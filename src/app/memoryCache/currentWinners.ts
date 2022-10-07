import { TWinnerReq } from '../types/index.js'

export interface ICurrentWinnersCache {
    addWinnerByCurrency: ({ currency, winner }: {currency: string, winner: TWinnerReq }) => void
    getWinnersByCurrency: (currency: string) => Array<TWinnerReq>
}

export class CurrentWinnersCache implements ICurrentWinnersCache {
    winnersMap: Map<string, Array<TWinnerReq>>
    limmit: number

    constructor(limmit: number) {
        this.winnersMap = new Map()
        this.limmit = limmit
    }

    private setWinnersByCurrency(currency: string) {
        if (!this.winnersMap.has(currency)) this.winnersMap.set(currency, [])
    }

    addWinnerByCurrency({ currency, winner }: {currency: string, winner: TWinnerReq }) {
        const winners = this.getWinnersByCurrency(currency)
        winners.unshift(winner)
        if (winners.length > this.limmit) {
            winners.length = this.limmit
        }
    }

    getWinnersByCurrency(currency: string) : Array<TWinnerReq> {
        this.setWinnersByCurrency(currency)
        return this.winnersMap.get(currency)
    }
}
