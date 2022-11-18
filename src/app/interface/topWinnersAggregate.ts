import { TWinnerLocal } from '../types/index.js'

export interface ITopWinnersAggregate {
    add: ({ currency, item } : { currency: string, item: TWinnerLocal }) => Boolean
    getList: (currency: string) => Array<TWinnerLocal>
    toJSON: () => string
}
