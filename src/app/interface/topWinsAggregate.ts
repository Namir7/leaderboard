import type { TTopWin, TWinnerReq } from '../types/index.js'

export interface ITopWinsAggregate {
    add({ currency, item } : { currency: string, item: TWinnerReq }): void
    get(currency: string): TTopWin
    getAll(): { [index: string]: TTopWin }
    fromJSON(): void
    toJSON(): string
}
