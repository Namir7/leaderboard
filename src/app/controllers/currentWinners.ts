import { TWinnerReq } from '../types/index.js'

export interface ICurrentWinnersController {
    getByCurrency: (currency: string) => Array<TWinnerReq>
    addByCurrency: ({ currency, winner }: { currency: string, winner: TWinnerReq }) => void
}

export class CurrentWinnersController implements ICurrentWinnersController {
    // private service: ICurrentWinnersService
    //
    // constructor({ service }: { service: ICurrentWinnersService }) {
    //     this.service = service
    // }
    //
    // getWinnersByCurrency(currency: string) {
    //     return this.service.getWinnersByCurrency(currency)
    // }
    //
    // addWinnerByCurrency({ currency, winner }: { currency: string; winner: TWinnerReq }) {
    //     this.service.addWinnerByCurrency({ currency, winner })
    // }

    winnersMap: Map<string, Array<TWinnerReq>>
    limit: number

    constructor(limit: number) {
        this.winnersMap = new Map()
        this.limit = limit
    }

    private setWinnersByCurrency(currency: string) {
        if (!this.winnersMap.has(currency)) this.winnersMap.set(currency, [])
    }

    addByCurrency({ currency, winner }: {currency: string, winner: TWinnerReq }) {
        const winners = this.getByCurrency(currency)
        winners.unshift(winner)
        winners.length = this.limit
    }

    getByCurrency(currency: string) : Array<TWinnerReq> {
        this.setWinnersByCurrency(currency)
        return this.winnersMap.get(currency)
    }
}
