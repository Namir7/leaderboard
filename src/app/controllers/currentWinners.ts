import { ICurrentWinnersService } from '../service/currentWinners.js'
import { TWinnerReq } from '../types/index.js'

export interface ICurrentWinnersController {
    getWinnersByCurrency: (currency: string) => Array<TWinnerReq>
    addWinnerByCurrency: ({ currency, winner }: { currency: string, winner: TWinnerReq }) => void
}

export class CurrentWinnersController implements ICurrentWinnersController {
    private service: ICurrentWinnersService

    constructor({ service }: { service: ICurrentWinnersService }) {
        this.service = service
    }

    getWinnersByCurrency(currency: string) {
        return this.service.getWinnersByCurrency(currency)
    }

    addWinnerByCurrency({ currency, winner }: { currency: string; winner: TWinnerReq }) {
        this.service.addWinnerByCurrency({ currency, winner })
    }
}
