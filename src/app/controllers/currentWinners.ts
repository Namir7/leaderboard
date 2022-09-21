import { ICurrentWinnersCache } from '../memoryCache/currentWinners.js'
import { TWinnerReq } from '../types/index.js'

export interface ICurentWinnersController {
    getWinnersByCurrency: (currency: string) => Array<TWinnerReq>
    addWinnerByCurrency: ({ currency, winner }: { currency: string, winner: TWinnerReq }) => void
}

export class CurrentWinnersController implements ICurentWinnersController {
    private cache: ICurrentWinnersCache

    constructor({ cache }: { cache: ICurrentWinnersCache }) {
        this.cache = cache
    }

    getWinnersByCurrency(currency: string) {
        const { items } = this.cache.getWinnersByCurrency(currency)
        return items
    }

    addWinnerByCurrency({ currency, winner }: { currency: string; winner: TWinnerReq }) {
        this.cache.addWinnerByCurrency({ currency, winner })
    }
}
