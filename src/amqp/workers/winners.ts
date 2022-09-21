import AbstractWorker from './abstract.js'
import { winnersConfig } from '../../config.js'

export interface IWinnersWorker {
    onSendWinners: (handler: Function) => Promise<void>
}

export class WinnersWorker extends AbstractWorker implements IWinnersWorker {
    async onSendWinners(handler: Function) {
        try {
            await this.channel.assertQueue(winnersConfig.queue, { durable: true })
            await this.channel.consume(winnersConfig.queue, async ({ content }) => {
                const data = JSON.parse(content.toString())
                handler(data)
            }, { noAck: true })
        } catch (err) {
            this.logger.error(err)
        }
    }
}
