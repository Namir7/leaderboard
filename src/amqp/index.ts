import { Channel } from 'amqplib'
import type { TWinnerReq } from '../app/types/index.js'
import { nodeEnv } from '../config.js'
import { MockWinnersWorker } from './implementation/workers/mockWinners.js'
import { WinnersWorker } from './implementation/workers/winners.js'
import type { App } from '../app/index.js'
import type { IWinnersWorker } from './interface/winnersWorker.js'
import { IWinsManager } from '../app/implementation/aggregates/winsManager.js'

export default async ({ channel, app, winsManager }:
    { channel: Channel, app: App, winsManager: IWinsManager }) => {
    let winnersWorker: IWinnersWorker
    switch (nodeEnv) {
        case 'dev:mock':
            winnersWorker = new MockWinnersWorker()
            break
        default:
            winnersWorker = new WinnersWorker({ channel, logger: app.logger })
    }

    await winnersWorker.onSendWinners(async (winner: TWinnerReq) => {
        if (winner.type !== 'playerWin') return
        const { data } = winner
        const { currency, amount, playerId } = data
        await winsManager.saveNewRecord({ currency, amount, playerId })
        await app.addWinnerByCurrency({ currency, winner })
    })
}
