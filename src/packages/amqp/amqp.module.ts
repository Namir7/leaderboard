import { EventEmitterModule } from '../../modules/event-emitter/event-emitter.module.js'
import { LoggerModule } from '../logger/logger.module.js'
import { AmqpConnection } from './amqp-connection.js'

export type AmqpModule = {
    connection: AmqpConnection
}

type Deps = {
    logger: LoggerModule
    eventEmitter: EventEmitterModule
}

export const amqpModule = ({ logger, eventEmitter }: Deps): AmqpModule => {
    const connection = new AmqpConnection({
        logger: logger.instance,
        eventEmitter: eventEmitter.emitter,
    })

    return { connection }
}
