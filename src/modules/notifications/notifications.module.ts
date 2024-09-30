import { LoggerModule } from '../../packages/logger/logger.module'
import { RmqModule } from '../../packages/rmq/rmq.module'
import { NotificationsService } from './notifications.service.js'

export type NotificationsModule = {
    service: NotificationsService
}

type Deps = {
    queue: string
    rmq: RmqModule,
    logger: LoggerModule
}

export const notificationsModule = ({ queue, rmq, logger }: Deps): NotificationsModule => {
    const service = new NotificationsService({
        queue,
        channel: rmq.channel,
        logger: logger.instance,
    })

    return { service }
}
