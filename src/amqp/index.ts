import { Channel } from 'amqplib'
import type { TWinnerReq, TWinnersConfig } from '../app/types/index.js'
import { nodeEnv } from '../config.js'
import { MockWinnersWorker } from './implementation/workers/mockWinners.js'
import { WinnersWorker } from './implementation/workers/winners.js'
import type { App } from '../app/index.js'
import type { IWinnersWorker } from './interface/winnersWorker.js'
import { IWinsManager } from '../app/implementation/aggregates/winsManager.js'

export default async ({ channel, app, winnersConfig, winsManager }:
    { channel: Channel, app: App, winnersConfig: TWinnersConfig, winsManager: IWinsManager }) => {
    let winnersWorker: IWinnersWorker
    switch (nodeEnv) {
        case 'dev:mock':
            winnersWorker = new MockWinnersWorker()
            break
        default:
            winnersWorker = new WinnersWorker({ channel, logger: app.logger, winnersConfig })
    }

    await winnersWorker.onSendWinners(async (winner: TWinnerReq) => {
        console.log(winner)
        await winsManager.saveNewRecord(winner)
        const { currency } = winner
        await app.addWinnerByCurrency({ currency, winner })
    })
}
