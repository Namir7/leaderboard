import { LastWinners } from '../entities/lastWinners.js'
import { TWinnerReq } from '../win-request.js'

type TWinnersConfig = {
    RUB: { amount: number},
    time: number,
    countTopWinners: number,
    countCurrentWinners: number
}

const winnersConfig: TWinnersConfig = {
    RUB: { amount: Number(process.env.LIMIT_AMOUNT_RUB ?? 300) },
    time: Number(process.env.LIMIT_TIME ?? 5000),
    countTopWinners: Number(process.env.COUNT_TOP_WINNERS ?? 7),
    countCurrentWinners: Number(process.env.COUNT_CURRENT_WINNERS ?? 7),
}

export interface ILastWinnersAggregate {
    add({ currency, item } : { currency: string, item: TWinnerReq }): void
    getList(currency: string): Array<TWinnerReq>
}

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
