import type { TWinnerReq } from '../../types/index.js'

export class TopWinners {
    items: Array<TWinnerReq>
    maxLength: number
    constructor({ maxLength = 7 }) {
        this.maxLength = maxLength
        this.items = []
    }

    add(item: TWinnerReq) {
        const index = this.items.findIndex(entry => Number(entry.data.amount) < Number(item.data.amount) || (
            Number(entry.data.amount) === Number(item.data.amount)
                    && entry.timestamp < item.timestamp
        ))
        if (index === -1) {
            this.items.push(item)
        } else {
            this.items.splice(index, 0, item)
        }

        if (this.items.length > this.maxLength) {
            this.items.length = this.maxLength
        }
    }

    getList() {
        return this.items
    }

    static create(params, winners) {
        const list = new TopWinners({ maxLength: params.maxLength })
        list.items = winners
        return list
    }
}
