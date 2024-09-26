import { Channel } from 'amqplib'
import type { INotificationsService } from './notifications.interface.js'
import { ILogger } from '../packages/logger/ILogger.js'
import { WinResponse } from '../wins/types/win-reponse.type.js'

export class NotificationsService implements INotificationsService {
    private channel: Channel
    private logger: ILogger

    constructor(
        di: {
            channel: Channel,
            logger: ILogger
        },
    ) {
        this.channel = di.channel
        this.logger = di.logger
    }

    async createNotification({ recipients, winner }: {
        recipients: Array<string>,
        winner: WinResponse
    }) {
        try {
            await this.channel.assertQueue('notifications.role')
            const data = JSON.stringify({
                role: recipients,
                payload: {
                    type: 'NEW_WINNER_BY_CURRENCY',
                    data: winner,
                },
            })
            const buffer = Buffer.from(data)
            this.channel.sendToQueue('notifications.role', buffer)
            this.logger.warn(`send notifications for ${JSON.stringify(recipients)}`)
            this.logger.warn(data)
        } catch (err) {
            this.logger.error(err)
        }
    }
}
