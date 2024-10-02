import { TimeSeries } from '../interfaces/handlers/time-series.interface'
import { ProcessWinEvent } from '../interfaces/process-win.interface'
import { WinMessage } from '../types/win-payload.type'

type Entry = {
    amount: number
    payload: WinMessage
}

type Container = {
    storage: TimeSeries<Entry>
}

export class TopActualWinsService implements ProcessWinEvent {
    private storage: TimeSeries<Entry>

    constructor(container: Container) {
        this.storage = container.storage
    }

    async process(payload: WinMessage) {
        const { currency, amount, timestamp } = payload

        const entry = await this.storage.get(timestamp, currency)

        if (entry && amount < entry.amount) {
            return
        }

        await this.storage.set(timestamp, { amount, payload }, currency)

        const bucketsSize = await this.storage.bucketsLength(currency)
        if (bucketsSize > this.storage.capacity) {
            const clearTimestamp = new Date().valueOf() - this.storage.retention
            await this.storage.removeMany(clearTimestamp, currency)
        }
    }

    async get(currency: string) {
        const topWin = await this.storage.max((entry: Entry) => entry.amount, currency)

        return topWin
    }
}
