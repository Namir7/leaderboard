import { TWinnerReq } from '../types/index.js'
import { ITopWinnersModel } from '../models/topWinners'

export interface ITopWinnersService {
    addWinnerByCurrency: ({ currency, winner }: {currency: string, winner: TWinnerReq }) => void
    // addWinnersByCurrency({ currency, winners }: {currency: string, winners: Array<TWinnerReq> })
    getWinnersByCurrency: (currency: string) => Array<TWinnerReq>
    // checkWinnerInTop: ({ currency, winner }: { currency: string, winner: TWinnerReq }) => boolean
}

export class TopWinnersService implements ITopWinnersService {
    winnersMap: Map<string, Array<TWinnerReq>>
    limit: number
    model: ITopWinnersModel

    constructor({ limit, model }:{ limit: number, model: ITopWinnersModel }) {
        this.limit = limit
        this.model = model
        this.winnersMap = this.model.get()
    }
}
