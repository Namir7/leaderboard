import { TWinnerReq } from '../../types/index.js'

export interface ITopWinners {
    add: (item: TWinnerReq) => void
    getList: () => Array<TWinnerReq>
    // create: (params: { maxLength: number }, winners: Array<TWinnerReq>) => Array<TWinnerReq>
}
