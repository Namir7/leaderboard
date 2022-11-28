import type { TWinnerLocal } from '../../types/index.js'

export class LastWinners {
    items: Array<TWinnerLocal>
    maxLength: number
    constructor({ maxLength = 7 }) {
        this.maxLength = maxLength
        this.items = []
    }

    add(item: TWinnerLocal) {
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
