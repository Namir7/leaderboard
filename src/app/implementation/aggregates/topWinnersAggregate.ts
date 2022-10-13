import { winnersConfig } from '../../../config.js'
import { TWinnerReq } from '../../types/index.js'
import { TopWinners } from '../entities/topWinners.js'
import { ITopWinnersAggregate } from '../../interface/aggredates/topWinnersAggregate.js'
import { ITopWinners } from '../../interface/entities/topWinners.js'

export class TopWinnersAggregate implements ITopWinnersAggregate {
    maxLength: number
    winnersMap: Map<string, ITopWinners>

    constructor() {
        this.maxLength = winnersConfig.countTopWinners
        this.winnersMap = new Map()
    }

    add({ currency, item } : { currency: string, item: TWinnerReq }) {
        if (!this.winnersMap.has(currency)) {
            this.winnersMap.set(currency, TopWinners.create({ maxLength: this.maxLength }, []))
        }
        const oldList = Array.from(this.winnersMap.get(currency).getList())
        this.winnersMap.get(currency).add(item)
        const newList = Array.from(this.winnersMap.get(currency).getList())
        const hasChanged = newList.reduce(
            (result, _, index) => result || (oldList[index] !== newList[index]),
            false,
        )
        return hasChanged
    }

    getList(currency: string) {
        if (this.winnersMap.has(currency)) {
            return this.winnersMap.get(currency).getList()
        }
        return []
    }

    toJSON() {
        const data = Array.from(this.winnersMap) // Entries of [currency, list)
            .map(([currency, topWinList]) => [currency, topWinList.getList()]) // Entries of [currency, Array]
        return JSON.stringify(Object.fromEntries(data))
    }

    static fromJSON(json: string) {
        const object = JSON.parse(json)
        const entries = Object.entries(object) as Array<[string, Array<TWinnerReq>]>

        const aggregate = new TopWinnersAggregate()
        for (const [currency, array] of entries) {
            for (const item of array) {
                aggregate.add({ currency, item })
            }
        }
        return aggregate
    }
}
