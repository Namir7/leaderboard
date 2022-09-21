import { TWinnerReq } from '../types/index.js'

type TCurrentWinners = {
    items: Array<TWinnerReq>
    pointer: number
}

export interface ICurrentWinnersCache {
    addWinnerByCurrency: ({ currency, winner }: {currency: string, winner: TWinnerReq }) => void
    getWinnersByCurrency: (currency: string) => TCurrentWinners
}

export class CurrentWinnersCache implements ICurrentWinnersCache {
    winnersMap: Map<string, TCurrentWinners>
    limmit: number

    constructor(limmit: number) {
        this.winnersMap = new Map()
        this.limmit = limmit
    }

    private setWinnersByCurrency(currency: string) {
        if (!this.winnersMap.has(currency)) this.winnersMap.set(currency, { items: [], pointer: 0 })
    }

    addWinnerByCurrency({ currency, winner }: {currency: string, winner: TWinnerReq }) {
        const winners = this.getWinnersByCurrency(currency)
        if (winners.pointer === this.limmit - 1) winners.pointer = 0
        winners.items[winners.pointer] = winner
        winners.pointer += 1
    }

    getWinnersByCurrency(currency: string) : TCurrentWinners {
        this.setWinnersByCurrency(currency)
        return this.winnersMap.get(currency)
    }
}
