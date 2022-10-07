import { TopWinnersModel } from '../models/topWinners.js'
import { TWinnerReq } from '../types/index.js'

export interface ITopWinnersController {
    getByCurrency: (currency: string) => Array<TWinnerReq>
    addByCurrency: ({ currency, winner }: { currency: string, winner: TWinnerReq }) => void
}

export class TopWinnersController implements ITopWinnersController {
    private model: TopWinnersModel
    private winnersMap: Map<string, Array<TWinnerReq>>
    private limit: number

    constructor({ model, limit }: {
        model: TopWinnersModel, limit: number}) {
        this.model = model
        this.limit = limit
        this.winnersMap = this.model.get()
    }

    private setByCurrency(currency: string) {
        if (!this.winnersMap.has(currency)) {
            this.winnersMap.set(currency, [])
        }
    }

    private checkWin({ winner, winnersByCurrency }
                         : { winner: TWinnerReq, winnersByCurrency: Array<TWinnerReq>}): { index: number } {
        const index = winnersByCurrency.findIndex(({ amount, timestamp }) => {
            if (amount === winner.amount) {
                return timestamp < winner.timestamp
            }
            return amount < winner.amount
        })
        return { index }
    }

    private checkLimit(winnersByCurrency: Array<TWinnerReq>) {
        if (winnersByCurrency.length > this.limit) {
            winnersByCurrency.length = this.limit
        }
    }

    private checkInTop({ currency, winner }: { currency: string, winner: TWinnerReq }) {
        const winnersByCurrency = this.getByCurrency(currency)
        const index = winnersByCurrency.findIndex(({ playerId }) => playerId === winner.playerId)
        if (index >= 0) this.model.update(this.winnersMap)
    }

    getByCurrency(currency: string) {
        this.setByCurrency(currency)
        return this.winnersMap.get(currency)
    }

    addByCurrency({ currency, winner }: { currency: string, winner: TWinnerReq }) {
        const winnersByCurrency = this.getByCurrency(currency)
        const { index } = this.checkWin({ winner, winnersByCurrency })
        if (index === -1) {
            winnersByCurrency.push(winner)
        } else {
            winnersByCurrency.splice(index, 0, winner)
        }
        this.checkLimit(winnersByCurrency)
        this.checkInTop({ currency, winner })
    }
}
