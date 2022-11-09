import { Channel } from 'amqplib'
import { Logger } from 'pino'
import { winnersConfig } from '../../../config.js'
import { IWinnersWorker } from '../../interface/winnersWorker.js'

export class WinnersWorker implements IWinnersWorker {
    channel: Channel
    logger: Logger

    constructor({ channel, logger }: {
        channel: Channel,
        logger: Logger }) {
        this.channel = channel
        this.logger = logger
    }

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
