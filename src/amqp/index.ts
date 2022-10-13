import { Channel } from 'amqplib-as-promised'
import { IApp } from '../app/interface/index.js'
import { TWinnerReq } from '../app/types/index.js'
import { WinnersWorker } from './workers/winners.js'
import { mode } from '../config.js'
import { MockWinnersWorker } from './workers/mockWinners.js'

export default async ({ channel, app }: { channel: Channel, app: IApp }) => {
    let winnersWorker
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
