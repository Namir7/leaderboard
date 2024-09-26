import { Channel } from 'amqplib'
import { nodeEnv } from '../config.js'
import { IWinsManager } from '../__wins-storage/winsManager.js'
import { WinEvent } from '../modules/wins/types/win-payload.type.js'
import { MockWinnersWorker } from './winners-worker.mock.js'
import { WinnersWorker } from './winners-worker.js'
import type { IWinnersWorker } from './winners-worker.interface.js'
import { Logger } from '../packages/logger/logger.js'

type Args = {
    channel: Channel,
    logger: Logger,
    winsManager: IWinsManager
}

export default async ({ channel, winsManager, logger }: Args) => {
    let winnersWorker: IWinnersWorker
    switch (nodeEnv) {
        case 'dev:mock':
            winnersWorker = new MockWinnersWorker()
            break
        default:
            winnersWorker = new WinnersWorker({ channel, logger })
    }

    await winnersWorker.onSendWinners(async (winner: WinEvent) => {
        if (winner.type !== 'playerWin') return

        const { data } = winner
        const { currency, amount, playerId } = data
        await winsManager.saveNewRecord({ currency, amount, playerId })
        // await app.addWinnerByCurrency({ currency, winner })
    })
}
