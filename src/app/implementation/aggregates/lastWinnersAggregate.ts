import { winnersConfig } from '../../../config.js'
import { TWinnerReq } from '../../types/index.js'
import { LastWinners } from '../entities/lastWinners.js'
import { ILastWinnersAggregate } from '../../interface/aggredates/lastWinnersAggregate.js'
import { ILastWinners } from '../../interface/entities/lastWinners.js'

export class LastWinnersAggregate implements ILastWinnersAggregate {
    maxLength: number
    winnersMap: Map<string, ILastWinners>

    constructor() {
        this.maxLength = winnersConfig.countTopWinners
        this.winnersMap = new Map()
    }

    add({ currency, item } : { currency: string, item: TWinnerReq }) {
        if (!this.winnersMap.has(currency)) {
            this.winnersMap.set(currency, new LastWinners({ maxLength: this.maxLength }))
        }
        this.winnersMap.get(currency).add(item)
    }

    getList(currency: string) {
        if (this.winnersMap.has(currency)) {
            return this.winnersMap.get(currency).getList()
        }
        return []
    }
}
