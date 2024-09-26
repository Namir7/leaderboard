import { TopWinners } from '../entities/topWinners.js'
import { ICountersRepository } from '../file-repository.js'
import { TWinnerReq } from '../win-request.js'

export interface ITopWinnersAggregate {
    add({ currency, item } : { currency: string, item: TWinnerReq }): void
    getList(currency: string): Array<TWinnerReq>
    fromJSON(): void
    toJSON(): string
}

export class TopWinnersAggregate implements ITopWinnersAggregate {
    maxLength: number
    winnersMap: Map<string, TopWinners>
    private repository: ICountersRepository

    constructor({ winnersConfig, repository }) {
        this.repository = repository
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

        if (hasChanged) {
            this.repository.save(this.toJSON())
        }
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

    private isOldFormat(item) {
        return !('type' in item && 'data' in item)
    }

    fromJSON() {
        const json = this.repository.read()
        const object = JSON.parse(json)
        const entries = Object.entries(object) as Array<[string, Array<TWinnerReq>]>

        /* eslint-disable-next-line */
        for (const [currency, array] of entries) {
            /* eslint-disable-next-line */
            for (const item of array) {
                if (this.isOldFormat(item)) {
                    continue
                }
                this.add({ currency, item })
            }
        }
    }
}
