import { Channel } from 'amqplib-as-promised/lib'
import { Logger } from 'pino'
import { TWinnerRes } from '../types'

export interface INotificationsService {
    createNotification: ({ recipients, winner }: { recipients: Array<string>, winner: TWinnerRes }) => void
}

export class NotificationsService implements INotificationsService {
    private channel: Channel
    private log: Logger

    constructor({ channel, log }: {
        channel: Channel,
        log: Logger }) {
        this.channel = channel
        this.log = log
    }

    async createNotification({ recipients, winner }: { recipients: Array<string>, winner: TWinnerRes }) {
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
            await this.channel.sendToQueue('notifications.role', buffer)
            console.log('send notifications', recipients, data)
        } catch (err) {
            this.log.error(err)
        }
    }
}
