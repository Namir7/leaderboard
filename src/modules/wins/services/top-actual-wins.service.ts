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
        const entry = await this.storage.get(payload.timestamp, payload.data.currency)

        if (entry && payload.data.amount < entry.amount) {
            return
        }

        await this.storage.set(
            payload.timestamp,
            { amount: payload.data.amount, payload },
            payload.data.currency,
        )

        const bucketsSize = await this.storage.bucketsLength(payload.data.currency)
        if (bucketsSize > this.storage.capacity) {
            const clearTimestamp = new Date().valueOf() - this.storage.retention
            await this.storage.removeMany(clearTimestamp, payload.data.currency)
        }
    }

    async get(currency: string) {
        const topWin = await this.storage.max((entry: Entry) => entry.amount, currency)

        return topWin
    }
}
