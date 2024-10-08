import { ProcessWinEvent } from '../interfaces/process-win.interface'
import { WinMessage } from '../types/win-payload.type'
import { Queue } from '../interfaces/handlers/queue.interface'

type Entry = {
    payload: WinMessage
}

type Container = {
    storage: Queue<Entry>
}

export class LastWinsService implements ProcessWinEvent {
    private storage: Queue<Entry>

    constructor(container: Container) {
        this.storage = container.storage
    }

    async process(payload: WinMessage) {
        const entry = { payload }

        await this.storage.push(entry, payload.currency)
        const length = await this.storage.length(payload.currency)

        if (length > this.storage.capacity) {
            this.storage.pop(payload.currency)
        }
    }

    async get(currency: string): Promise<Entry[]> {
        const queue = await this.storage.getAll(currency)

        return queue
    }
}
