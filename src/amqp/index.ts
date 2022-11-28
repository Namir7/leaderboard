import { Channel } from 'amqplib'
import type { TWinnerReq, TWinnersConfig } from '../app/types/index.js'
import { mode } from '../config.js'
import { MockWinnersWorker } from './implementation/workers/mockWinners.js'
import { WinnersWorker } from './implementation/workers/winners.js'
import type { App } from '../app/index.js'
import type { IWinnersWorker } from './interface/winnersWorker.js'

export default async ({ channel, app, winnersConfig }: { channel: Channel, app: App, winnersConfig: TWinnersConfig }) => {
    let winnersWorker: IWinnersWorker
    switch (mode) {
        case 'prod':
            winnersWorker = new WinnersWorker({ channel, logger: app.logger, winnersConfig })
            break
        default:
            winnersWorker = new MockWinnersWorker()
    }
    await winnersWorker.onSendWinners(async (winner: TWinnerReq) => {
        const { currency, amount } = winner
        if (typeof amount === 'string') winner.amount = parseFloat(amount)
        await app.addWinnerByCurrency({ currency, winner })
    })
}
