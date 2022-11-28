import type { ITopWinsAggregate } from '../../interface/topWinsAggregate.js'
import type { TTopWin, TWinnerLocal } from '../../types/index.js'
import type { ICountersRepository } from '../../interface/topWinners.js'

export class TopWinsAggregate implements ITopWinsAggregate {
    winsMap: Map<string, TTopWin>
    private repository: ICountersRepository

    constructor({ repository }) {
        this.repository = repository
        this.winsMap = new Map()
    }

    add({ currency, item }: { currency: string; item: TWinnerLocal }): void {
        if (!this.winsMap.has(currency)) {
            this.winsMap.set(currency, { amount: item.amount, timestamp: item.timestamp })
            this.repository.save(this.toJSON())
        }

        const currentTopWin = this.winsMap.get(currency)
        const dayAgo = new Date()
        dayAgo.setTime(dayAgo.getTime() - (24 * 60 * 60 * 1000))

        if (currentTopWin.timestamp < dayAgo) {
            this.winsMap.set(currency, { amount: item.amount, timestamp: item.timestamp })
            this.repository.save(this.toJSON())
        }

        if (currentTopWin.amount < item.amount) {
            this.winsMap.set(currency, { amount: item.amount, timestamp: item.timestamp })
            this.repository.save(this.toJSON())
        }
    }

    get(currency: string): TTopWin {
        const topWin = this.winsMap.get(currency)
        return topWin ?? { amount: 0, timestamp: new Date() }
    }

    getAll() {
        return Object.fromEntries(this.winsMap)
    }

    toJSON(): string {
        return JSON.stringify(Object.fromEntries(this.winsMap))
    }

    fromJSON() {
        const json = this.repository.read()
        const object = JSON.parse(json)
        for (const currency in object) {
            this.add({ currency, item: object[currency] })
        }
    }
}
