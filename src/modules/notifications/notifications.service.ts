import { Channel } from 'amqplib'
import { Logger } from '../../packages/logger/logger'
import { WinResponse } from '../wins/types/win-reponse.type.js'
import type { INotificationsService } from './notifications.interface.js'

type Container = {
    queue: string
    channel: Channel,
    logger: Logger,
}

export class NotificationsService implements INotificationsService {
    private queue: string
    private channel: Channel
    private logger: Logger

    constructor(container: Container) {
        this.queue = container.queue
        this.channel = container.channel
        this.logger = container.logger
    }

    async createNotification({ recipients, winner }: {
        recipients: Array<string>,
        winner: WinResponse
    }) {
        try {
            await this.channel.assertQueue(this.queue)
            const data = JSON.stringify({
                role: recipients,
                payload: {
                    type: 'NEW_WINNER_BY_CURRENCY',
                    data: winner,
                },
            })
            const buffer = Buffer.from(data)
            this.channel.sendToQueue(this.queue, buffer)
            this.logger.warn(`send notifications for ${JSON.stringify(recipients)}`)
            this.logger.warn(data)
        } catch (err) {
            this.logger.error(err)
        }
    }
}
