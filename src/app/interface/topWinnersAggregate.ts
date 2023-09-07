import type { TWinnerReq } from '../types/index.js'

export interface ITopWinnersAggregate {
    add({ currency, item } : { currency: string, item: TWinnerReq }): void
    getList(currency: string): Array<TWinnerReq>
    fromJSON(): void
    toJSON(): string
}
