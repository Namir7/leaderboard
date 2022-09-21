import assert from 'assert'
import { DaoTopWinners } from '../dao/topWinners.js'
import { NotFound } from '../errors/index.js'
import { ITopWinnersCache } from '../memoryCache/topWinners.js'
import { TWinnerReq } from '../types/index.js'

export interface ITopWinnersController {
    getWinnersByCurrency: (currency: string) => Promise<Array<TWinnerReq>>
    addWinnerByCurrency: ({ currency, winner }: { currency: string, winner: TWinnerReq }) => void
}

export class TopWinersController implements ITopWinnersController {
    private dao: DaoTopWinners
    private cache: ITopWinnersCache

    constructor({ dao, cache }: {
            dao: DaoTopWinners,
            cache: ITopWinnersCache}) {
        this.dao = dao
        this.cache = cache
    }

    async getWinnersByCurrency(currency: string) {
        let winners = []
        try {
            winners = this.cache.getWinnersByCurrency(currency)
            assert(winners.length !== 0, new NotFound('top winners not found in cache'))
            return winners
        } catch (error) {
            switch (error.constructor) {
                case NotFound:
                    console.log(error.message)
                    winners = await this.dao.getWinnersByCurrency(currency)
                    this.cache.addWinnersByCurrency({ currency, winners })
                    return winners
                default:
                    throw error
            }
        }
    }

    async addWinnerByCurrency({ currency, winner }: { currency: string, winner: TWinnerReq }) {
        this.cache.addWinnerByCurrency({ currency, winner })
        if (this.cache.checkWinnerInTop({ currency, winner })) {
            this.dao.changeWinnersByCurrency({ currency, winners: this.cache.getWinnersByCurrency(currency) })
        }
    }
}
