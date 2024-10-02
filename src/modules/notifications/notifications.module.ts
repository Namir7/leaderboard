import { NotificationsConfig } from '../../config/includes/notifications.config.js'
import { LoggerModule } from '../../packages/logger/logger.module.js'
import { Messages } from '../message-broker/enums/messages.enum.js'
import { MessageBrokerModule } from '../message-broker/message-broker.module.js'
import { PlayersModule } from '../players/players.module.js'
import { winMessage } from '../wins/factories/win-message.factory.js'
import { WinMessageRaw } from '../wins/types/win-payload.type'
import { NotificationsService } from './notifications.service.js'

export type NotificationsModule = {
    service: NotificationsService
}

type Deps = {
    config: NotificationsConfig
    consumeQueue: string
    publishExchanger: string
    logger: LoggerModule
    messageBroker: MessageBrokerModule
    players: PlayersModule
}

export const notificationsModule = (deps: Deps): NotificationsModule => {
    const { consumeQueue, publishExchanger, logger, messageBroker, config, players } = deps

    const service = new NotificationsService({
        recipients: config.recipients,
        logger: logger.instance,
        messageBroker: messageBroker.broker,
        playersClient: players.client,
        publishExchanger,
    })

    messageBroker.broker.registerResolver<WinMessageRaw>(
        consumeQueue,
        Messages.PLAYER_WIN,
        async (raw: WinMessageRaw) => {
            const message = winMessage(raw)

            await service.handleMessage(message)
        },
    )

    return { service }
}
