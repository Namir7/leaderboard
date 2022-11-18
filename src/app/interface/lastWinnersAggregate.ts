import { TWinnerLocal } from '../types/index.js'

export interface ILastWinnersAggregate {
    add: ({ currency, item } : { currency: string, item: TWinnerLocal }) => void
    getList: (currency: string) => Array<TWinnerLocal>
}
