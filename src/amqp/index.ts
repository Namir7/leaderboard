import { Channel } from 'amqplib'
import { TWinnerReq } from '../app/types/index.js'
import { mode } from '../config.js'
import { MockWinnersWorker } from './implementation/workers/mockWinners.js'
import { WinnersWorker } from './implementation/workers/winners.js'
import type { App } from '../app/index.js'
import { IWinnersWorker } from './interface/winnersWorker.js'

export default async ({ channel, app }: { channel: Channel, app: App }) => {
    let winnersWorker: IWinnersWorker
    switch (mode) {
        case 'prod':
            winnersWorker = new WinnersWorker({ channel, logger: app.logger })
            break
        default:
            winnersWorker = new MockWinnersWorker()
    }
    await winnersWorker.onSendWinners(async (winner: TWinnerReq) => {
        const { currency } = winner
        await app.addWinnerByCurrency({ currency, winner })
    })
}
