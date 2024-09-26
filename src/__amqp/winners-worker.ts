import { Channel } from 'amqplib'
import type { IWinnersWorker } from '../../interface/winnersWorker.js'
import { ILogger } from '../../../packages/logger/ILogger.js'

export class WinnersWorker implements IWinnersWorker {
    channel: Channel
    logger: ILogger

    constructor({ channel, logger }: {
        channel: Channel,
        logger: ILogger
    }) {
        this.channel = channel
        this.logger = logger
    }

    async onSendWinners(handler: Function) {
        console.log('handler', handler)
        try {
            await this.channel.assertQueue('win-event-consumer-queue-1', { durable: true })
            await this.channel.bindQueue('win-event-consumer-queue-1', 'fanout-events-exchange', '')
            await this.channel.consume('win-event-consumer-queue-1', async ({ content }) => {
                const data = JSON.parse(content.toString())
                handler(data)
            }, { noAck: true })
        } catch (err) {
            this.logger.error(err)
        }
    }
}
