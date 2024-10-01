import { ProcessWinEvent } from '../interfaces/process-win.interface'
import { WinMessage } from '../types/win-payload.type'
import { SortedList } from '../interfaces/handlers/sorted-list.interface'

type Entry = {
    amount: number,
    payload: WinMessage
}

type Container = {
    storage: SortedList<Entry>
}

export class TopWinsService implements ProcessWinEvent {
    private storage: SortedList<Entry>

    constructor(container: Container) {
        this.storage = container.storage
    }

    async process(payload: WinMessage) {
        const { currency, amount } = payload.data

        const lastItem = await this.storage.lastItem(currency)
        const threshold = lastItem?.amount || 0
        const isFull = await this.storage.length(currency) === this.storage.capacity

        if (isFull && amount < threshold) {
            return
        }

        const score = amount
        const entry = { amount, payload }

        await this.storage.add(score, entry, currency)
        await this.storage.trim(0, this.storage.capacity, currency)

        // const length = await this.storage.length(currency)
        // if (length > this.storage.capacity) {
        //     await this.storage.trim(0, this.storage.capacity, currency)
        // }
    }

    async get(currency: string): Promise<Entry[]> {
        const sortedSet = await this.storage.getAll(currency)

        return sortedSet
    }
}
