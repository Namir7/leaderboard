import { TWinnerReq } from '../types/index.js'

export interface ITopWinnersCache {
    addWinnerByCurrency: ({ currency, winner }: {currency: string, winner: TWinnerReq }) => Boolean
    addWinnersByCurrency: ({ currency, winners }: {currency: string, winners: Array<TWinnerReq> }) => void
    getWinnersByCurrency: (currency: string) => Array<TWinnerReq>
    checkWinnerInTop: ({ currency, winner }: { currency: string, winner: TWinnerReq }) => boolean
}

export class TopWinnersCache implements ITopWinnersCache {
    winnersMap: Map<string, Array<TWinnerReq>>
    limmit: number

    constructor({ winnersMap, limmit }: { winnersMap: Map<string, Array<TWinnerReq>>, limmit: number }) {
        this.limmit = limmit
        this.winnersMap = winnersMap
    }

    setWinnersByCurrency(currency: string) {
        if (!this.winnersMap.has(currency)) this.winnersMap.set(currency, [])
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

    private checkLimmit(winnersByCurrency: Array<TWinnerReq>) {
        if (winnersByCurrency.length > this.limmit) {
            winnersByCurrency.length = this.limmit
        }
    }

    addWinnerByCurrency({ currency, winner }: {currency: string, winner: TWinnerReq }) {
        const winnersByCurrency = this.getWinnersByCurrency(currency)
        const { index } = this.checkWin({ winner, winnersByCurrency })
        if (index === -1) {
            winnersByCurrency.push(winner)
        } else {
            winnersByCurrency.splice(index, 0, winner)
        }
        this.checkLimmit(winnersByCurrency)
        return this.checkWinnerInTop({ currency, winner })
    }

    addWinnersByCurrency({ currency, winners }: { currency: string; winners: Array<TWinnerReq> }) {
        this.getWinnersByCurrency(currency).push(...winners)
    }

    getWinnersByCurrency(currency: string) : Array<TWinnerReq> {
        this.setWinnersByCurrency(currency)
        return this.winnersMap.get(currency)
    }

    checkWinnerInTop({ currency, winner }: { currency: string, winner: TWinnerReq }) {
        const winnersByCurrency = this.getWinnersByCurrency(currency)
        const index = winnersByCurrency.findIndex(({ sessionId }) => sessionId === winner.sessionId)
        return index >= 0
    }
}
