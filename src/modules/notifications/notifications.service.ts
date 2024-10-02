import { Logger } from '../../packages/logger/logger.js'
import { Messages } from '../message-broker/enums/messages.enum.js'
import { MessageBroker } from '../message-broker/message-broker.js'
import { IPlayersClient } from '../players/players.interface.js'
import { winResponseFactory, WinResponseFactory } from '../wins/factories/win-response.factory.js'
import { WinMessage } from '../wins/types/win-payload.type.js'
import { WinResponse } from '../wins/types/win-reponse.type.js'

type Container = {
    recipients: string[]
    publishExchanger: string
    logger: Logger
    messageBroker: MessageBroker
    playersClient: IPlayersClient
}

export class NotificationsService {
    private routingKey = 'role'

    private publishQueue: string
    private logger: Logger
    private messageBroker: MessageBroker
    private recipients: string[]

    private response: WinResponseFactory

    constructor(container: Container) {
        this.publishQueue = container.publishExchanger
        this.recipients = container.recipients

        this.logger = container.logger
        this.messageBroker = container.messageBroker

        this.response = winResponseFactory(container.playersClient)
    }

    async handleMessage(payload: WinMessage) {
        const win = await this.response(payload)

        await this.sendNotification(win)
    }

    async sendNotification(win: WinResponse) {
        const message = {
            role: this.recipients,
            payload: {
                type: Messages.NOTIFY_WIN,
                data: win,
            },
        }

        await this.messageBroker.sendMessage(this.publishQueue, this.routingKey, message)

        const recipientsStr = JSON.stringify(this.recipients)
        const msgStr = JSON.stringify(message)

        this.logger.warn(`Sent notification for ${recipientsStr}. Message: ${msgStr}`)
    }
}
