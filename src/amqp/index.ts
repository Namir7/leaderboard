import { Channel } from 'amqplib-as-promised'
import { IApp } from '../app/index.js'
import { TWinnerReq } from '../app/types/index.js'
import { WinnersWorker } from './workers/winners.js'

export default async ({ channel, app }: { channel: Channel, app: IApp }) => {
    const winnersWorker = new WinnersWorker({ channel, logger: app.logger })
    await winnersWorker.onSendWinners(async (winner: TWinnerReq) => {
        const { currency, amount } = winner
        if (typeof amount === 'string') winner.amount = parseFloat(amount)
        await app.addWinnerByCurrency({ currency, winner })
    })
}
