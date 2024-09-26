import { Channel } from 'amqplib'
import type { INotificationsService } from '../../../interface/notifications.js'
import type { TWinnerRes } from '../../../types/index.js'
import { ILogger } from '../../../interface/ILogger.js'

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
        winner: TWinnerRes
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
