import { Static, Type } from '@sinclair/typebox'
import { ILogger } from '../../packages/logger/ILogger.js'
import { ICountersRepository } from '../file-repository.js'
import { TWinnerReq } from '../win-request.js'

const TopWin = Type.Object({
    value: Type.Number(),
    timestamp: Type.Union([Type.Date(), Type.String(), Type.Number()]),
})

type TTopWin = Static<typeof TopWin>

export interface ITopWinsAggregate {
    add({ currency, item } : { currency: string, item: TWinnerReq }): void
    get(currency: string): TTopWin
    getAll(): { [index: string]: TTopWin }
    fromJSON(): void
    toJSON(): string
}

const AGGREGATE_BY_HOUR = {
    divider: 3600000,
    window: 24,
}
// const AGGREGATE_BY_MINUTE = {
//     divider: 60000,
//     window: 24 * 60,
// }

// const AGGREGATE_BY_CUSTOM = {
//     divider: 28800000,
//     window: 3,
// }

export class TopWinsAggregate implements ITopWinsAggregate {
    private repository: ICountersRepository
    private logger: ILogger

    // private readonly divider: number = AGGREGATE_BY_CUSTOM.divider
    // private readonly window: number = AGGREGATE_BY_CUSTOM.window

    private readonly divider: number = AGGREGATE_BY_HOUR.divider
    private readonly window: number = AGGREGATE_BY_HOUR.window

    // private readonly divider: number = AGGREGATE_BY_MINUTE.divider
    // private readonly window: number = AGGREGATE_BY_MINUTE.window

    topWinsByCurrencyMap: Map<string, Map<number, number>>

    constructor({ repository, logger }) {
        this.repository = repository
        this.topWinsByCurrencyMap = new Map()
        this.logger = logger
    }

    private getHash(timestamp: number) {
        return timestamp / this.divider | 0
    }

    add(params: { currency: string, item: TWinnerReq }): void {
        if (!['number', 'string'].includes(typeof params.item.data.amount)) {
            this.logger.error(`invalid amount type is ${typeof params.item.data.amount}`)
            return
        }
        if (!['number', 'string'].includes(typeof params.item.timestamp)) {
            this.logger.error(`invalid timestamp type is ${typeof params.item.timestamp}`)
            return
        }

        const amount = Number(params.item.data.amount)
        const timestamp = new Date(params.item.timestamp).getTime()
        const { currency } = params

        if (!this.topWinsByCurrencyMap.has(currency)) {
            this.topWinsByCurrencyMap.set(currency, new Map())
        }
        const data = this.topWinsByCurrencyMap.get(currency)

        const id = this.getHash(timestamp)
        const now = this.getHash(Date.now())

        if (id < now - this.window) {
            return
        }

        if (data.has(id)) {
            data.set(id, Math.max(data.get(id), amount))
        } else {
            data.set(id, amount)
        }

        if (data.size > this.window) {
            data.forEach((value, key, map) => {
                if (key < now - this.window) {
                    map.delete(key)
                }
            })
        }
        this.repository.save(this.toJSON())
    }

    get(currency: string): TTopWin {
        const data = this.topWinsByCurrencyMap.get(currency) ?? new Map()
        const now = this.getHash(Date.now())
        let value = 0
        data.forEach((winAmount, hash) => {
            if (winAmount > value && hash >= now - this.window) {
                value = winAmount
            }
        })
        // FIXME:
        //  Honestly, я не помню, за каким здесь нужен timestamp.
        //  По моему скромному мнению, он здесь в общем-то нафиг и не нужен,
        //  и можно его выпилить. Но пока оставлю, мало ли что
        return { value, timestamp: new Date().toISOString() }
    }

    getAll(): Record<string, TTopWin> {
        const result: Record<string, TTopWin> = {}
        this.topWinsByCurrencyMap.forEach((data, currency) => {
            result[currency] = this.get(currency)
        })
        return result
    }

    toJSON(): string {
        const object: Record<string, Array<[number, number]>> = {}
        this.topWinsByCurrencyMap.forEach((data, currency) => {
            object[currency] = [...data]
        })
        return JSON.stringify(object)
    }

    fromJSON() {
        const json = this.repository.read()
        const object = JSON.parse(json)
        /* eslint-disable-next-line */
        for (const currency in object) {
            this.topWinsByCurrencyMap.set(currency, new Map(object[currency]))
        }
    }
}
