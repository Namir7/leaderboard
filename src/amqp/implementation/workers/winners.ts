import { Channel } from 'amqplib'
import { Logger } from 'pino'
import type { IWinnersWorker } from '../../interface/winnersWorker.js'
import { TWinnersConfig } from '../../../app/types/index.js'

export class WinnersWorker implements IWinnersWorker {
    channel: Channel
    logger: Logger
    private winnersConfig: TWinnersConfig

    constructor({ channel, logger, winnersConfig }: {
        channel: Channel,
        logger: Logger
        winnersConfig: TWinnersConfig}) {
        this.channel = channel
        this.logger = logger
        this.winnersConfig = winnersConfig
    }

    async onSendWinners(handler: Function) {
        try {
            await this.channel.assertQueue(this.winnersConfig.queue, { durable: true })
            await this.channel.consume(this.winnersConfig.queue, async ({ content }) => {
                const data = JSON.parse(content.toString())
                handler(data)
            }, { noAck: true })
        } catch (err) {
            this.logger.error(err)
        }
    }
}
