import { TWinnerReq } from '../../types/index.js'

export interface ITopWinnersAggregate {
    add: ({ currency, item } : { currency: string, item: TWinnerReq }) => Boolean
    getList: (currency: string) => Array<TWinnerReq>
    toJSON: () => string
}
