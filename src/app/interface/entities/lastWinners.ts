import { TWinnerReq } from '../../types/index.js'

export interface ILastWinners {
    add: (item: TWinnerReq) => void
    getList: () => Array<TWinnerReq>
}
