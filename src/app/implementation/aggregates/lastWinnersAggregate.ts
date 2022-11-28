import { winnersConfig } from '../../../config.js'
import type { TWinnerReq } from '../../types/index.js'
import { LastWinners } from '../entities/lastWinners.js'
import type { ILastWinnersAggregate } from '../../interface/lastWinnersAggregate.js'

export class LastWinnersAggregate implements ILastWinnersAggregate {
    maxLength: number
    winnersMap: Map<string, LastWinners>

    constructor() {
        this.maxLength = winnersConfig.countTopWinners
        this.winnersMap = new Map()
    }

    add({ currency, item } : { currency: string, item: TWinnerReq }) {
        if (!this.winnersMap.has(currency)) {
            this.winnersMap.set(currency, LastWinners.create({ maxLength: this.maxLength }, []))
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
