import { ProcessWinEvent } from '../interfaces/process-win.interface'
import { WinEvent } from '../types/win-payload.type'
import { Queue } from '../interfaces/handlers/queue.interface'

type Entry = {
    payload: WinEvent
}

type Container = {
    storage: Queue<Entry>
}

export class LastWinsService implements ProcessWinEvent {
    private storage: Queue<Entry>

    constructor(container: Container) {
        this.storage = container.storage
    }

    async process(payload: WinEvent) {
        const { currency } = payload.data
        const entry = { payload }

        await this.storage.push(entry, currency)
        const length = await this.storage.length(currency)

        if (length > this.storage.capacity) {
            this.storage.pop(currency)
        }
    }

    async get(currency: string): Promise<Entry[]> {
        const queue = await this.storage.getAll(currency)

        return queue
    }
}
