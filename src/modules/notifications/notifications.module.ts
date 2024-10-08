import { Config } from '../../config/config.js'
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
    config: Config
    logger: LoggerModule
    messageBroker: MessageBrokerModule
    players: PlayersModule
}

export const notificationsModule = ({
    config,
    logger,
    messageBroker,
    players,
}: Deps): NotificationsModule => {
    const { recipients, minAmount } = config.notifications
    const consumeQueue = config.messageBroker.wins.name
    const publishExchanger = config.messageBroker.notifications.name

    const service = new NotificationsService({
        recipients,
        minAmount,
        publishExchanger,
        logger: logger.instance,
        publisher: messageBroker.publisher,
        playersClient: players.client,
    })

    messageBroker.consumer.registerResolver<WinMessageRaw>(
        consumeQueue,
        Messages.PLAYER_WIN,
        async (raw: WinMessageRaw) => {
            const message = winMessage(raw)

            await service.handleMessage(message)
        },
    )

    return { service }
}
