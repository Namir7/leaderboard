import { TimeSeries } from '../interfaces/handlers/time-series.interface'
import { ProcessWinEvent } from '../interfaces/process-win.interface'
import { WinEvent } from '../types/win-payload.type'

type Entry = {
    amount: number
    payload: WinEvent
}

type Container = {
    storage: TimeSeries<Entry>
    options: {
        retention: number
    }
}

export class TopActualWinsService implements ProcessWinEvent {
    private storage: TimeSeries<Entry>
    private retention: number

    constructor(container: Container) {
        this.storage = container.storage
        this.retention = container.options.retention
    }

    async process(payload: WinEvent) {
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
            const clearTimestamp = new Date().valueOf() - this.retention
            await this.storage.removeMany(clearTimestamp, payload.data.currency)
        }
    }

    async get(currency: string) {
        const topWin = await this.storage.aggregateMax((entry: Entry) => entry.amount, currency)

        return topWin
    }
}
