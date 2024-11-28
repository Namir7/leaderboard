import { Logger } from '../../packages/logger/logger.js'
import { Messages } from '../message-broker/enums/messages.enum.js'
import { MessagesPublisher } from '../message-broker/interfaces/publisher.interface.js'
import { IPlayersClient } from '../players/players.interface.js'
import {
    winResponseFactory,
    WinResponseFactory,
} from '../wins/factories/win-response.factory.js'
import { WinMessage } from '../wins/types/win-payload.type.js'
import { WinResponse } from '../wins/types/win-reponse.type.js'

type Container = {
    recipients: string[]
    publishExchanger: string
    logger: Logger
    publisher: MessagesPublisher
    playersClient: IPlayersClient
    minAmount: Record<string, number>
}

export class NotificationsService {
    private routingKey = 'role'
    private recipients: string[]
    private minAmount: Record<string, number>

    private publishQueue: string
    private logger: Logger
    private publisher: MessagesPublisher

    private response: WinResponseFactory

    constructor(container: Container) {
        this.publishQueue = container.publishExchanger
        this.recipients = container.recipients
        this.minAmount = container.minAmount

        this.logger = container.logger
        this.publisher = container.publisher

        this.response = winResponseFactory(container.playersClient)
    }

    async handleMessage(payload: WinMessage) {
        const win = await this.response(payload)
        const threshold = this.threshold(payload.currency)

        if (payload.amount > threshold) {
            await this.sendNotification(win)
        }
    }

    async sendNotification(win: WinResponse) {
        const message = {
            role: this.recipients,
            payload: {
                type: Messages.NOTIFY_WIN,
                data: win,
            },
        }

        try {
            await this.publisher.publish(
                this.publishQueue,
                this.routingKey,
                message,
            )
        } catch (error) {
            this.logger.error(
                `Error occured while publishing message: ${error}`,
            )
        }

        const recipientsStr = JSON.stringify(this.recipients)
        const msgStr = JSON.stringify(message)

        this.logger.info(
            `Sent notification for ${recipientsStr}. Message: ${msgStr}`,
        )
    }

    private threshold(currency: string): number {
        return this.minAmount[currency] || 0
    }
}
