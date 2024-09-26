import { Channel } from 'amqplib'
import { LoggerModule } from '../../packages/logger/logger.module'
import { NotificationsService } from './notifications.service.js'

export type NotificationsModule = {
    service: NotificationsService
}

type Deps = {
    channel: Channel,
    logger: LoggerModule
}

export const notificationsModule = ({ channel, logger }: Deps): NotificationsModule => {
    const service = new NotificationsService({ channel, logger: logger.instance })

    return { service }
}
