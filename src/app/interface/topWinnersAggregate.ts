import type { TWinnerLocal } from '../types/index.js'

export interface ITopWinnersAggregate {
    add({ currency, item } : { currency: string, item: TWinnerLocal }): void
    getList(currency: string): Array<TWinnerLocal>
    fromJSON(): void
    toJSON(): string
}
