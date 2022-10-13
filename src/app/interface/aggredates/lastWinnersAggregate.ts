import { TWinnerReq } from '../../types/index.js'

export interface ILastWinnersAggregate {
    add: ({ currency, item } : { currency: string, item: TWinnerReq }) => void
    getList: (currency: string) => Array<TWinnerReq>
}
