import { Channel, ConsumeMessage } from 'amqplib'
import { LastWinsService } from './services/last-wins.service'
import { TopWinsService } from './services/top-wins.service'
import { ILogger } from '../packages/logger/ILogger'
import { WinEvent } from './types/win-payload.type'
import { TopActualWinsService } from './services/top-actual-wins.service'

type Container = {
    queue: string
    logger: ILogger

    topWins: TopWinsService
    lastWins: LastWinsService
    topActualWins: TopActualWinsService
}

interface Consumer {
    listen(): Promise<void>
}

export class WinsConsumer implements Consumer {
    private queue: string
    private channel: Channel
    private logger: ILogger

    private topWins: TopWinsService
    private lastWins: LastWinsService
    private topActualWins: TopActualWinsService

    constructor(container: Container) {
        this.queue = container.queue
        this.logger = container.logger

        this.topWins = container.topWins
        this.lastWins = container.lastWins
        this.topActualWins = container.topActualWins
    }

    async bindChannel(channel: Channel) {
        try {
            await channel.assertQueue(this.queue, { durable: true })
            await channel.bindQueue(this.queue, 'fanout-events-exchange', '')

            this.channel = channel
        } catch (error) {
            this.logger.error(`Error while init channel: ${JSON.stringify(error)}`)
        }
    }

    async listen() {
        try {
            await this.channel.consume(this.queue, this.handleMessage.bind(this), { noAck: true })
        } catch (err: any) {
            this.logger.error(`Error while listen queue: ${JSON.stringify(err)}`)
        }
    }

    private async handleMessage(msg: ConsumeMessage) {
        const payload: WinEvent = JSON.parse(msg.content.toString())

        await this.topWins.process(payload)
        await this.lastWins.process(payload)
        await this.topActualWins.process(payload)
        // add to wins-db-manager
        // send to notifications service
    }
}
