import { TWinnerReq } from '../../types/index.js'
import { ILastWinners } from '../../interface/entities/lastWinners.js'

export class LastWinners implements ILastWinners {
    items: Array<TWinnerReq>
    maxLength: number
    constructor({ maxLength = 7 }) {
        this.maxLength = maxLength
        this.items = []
    }

    add(item: TWinnerReq) {
        this.items.unshift(item)
        if (this.items.length > this.maxLength) {
            this.items.length = this.maxLength
        }
    }

    getList() {
        return this.items
    }

    static create(params, winners) {
        const list = new LastWinners({ maxLength: params.maxLength })
        list.items = winners
        return list
    }
}
