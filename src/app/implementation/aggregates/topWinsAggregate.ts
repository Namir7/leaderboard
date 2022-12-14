import type { ITopWinsAggregate } from '../../interface/topWinsAggregate.js'
import type { TTopWin, TWinnerLocal } from '../../types/index.js'
import type { ICountersRepository } from '../../interface/topWinners.js'
import { ILogger } from '../../interface/ILogger.js'

export class TopWinsAggregate implements ITopWinsAggregate {
    winsMap: Map<string, TTopWin>
    private repository: ICountersRepository
    private logger: ILogger

    constructor({ repository, logger }) {
        this.repository = repository
        this.winsMap = new Map()
        this.logger = logger
    }

    add({ currency, item }: { currency: string; item: TWinnerLocal }): void {
        // TODO проверить item на amount и timestamp, что они строка или число
        if (!['number', 'string'].includes(typeof item.amount)) {
            this.logger.error(`invalid amount type is ${typeof item.amount}`)
            return
        }
        if (!['number', 'string'].includes(typeof item.timestamp)) {
            this.logger.error(`invalid timestamp type is ${typeof item.timestamp}`)
            return
        }

        if (!this.winsMap.has(currency)) {
            this.winsMap.set(currency, { amount: item.amount, timestamp: item.timestamp })
            this.repository.save(this.toJSON())
        }

        const currentTopWin = this.winsMap.get(currency)
        const dayAgo = (new Date()).getTime() - (24 * 60 * 60 * 1000)
        // dayAgo.setTime(dayAgo.getTime() - (24 * 60 * 60 * 1000))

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
