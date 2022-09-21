import { Channel } from 'amqplib-as-promised/lib'
import { Logger } from 'pino'

export default class AbstractWorker {
    channel: Channel
    logger: Logger

    constructor({ channel, logger }: {
        channel: Channel,
        logger: Logger }) {
        this.channel = channel
        this.logger = logger
    }
}
