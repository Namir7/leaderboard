import type { TTopWin, TWinnerLocal } from '../types/index.js'

export interface ITopWinsAggregate {
    add({ currency, item } : { currency: string, item: TWinnerLocal }): void
    get(currency: string): TTopWin
    fromJSON(): void
    toJSON(): string
}
