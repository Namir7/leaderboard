import { Config } from '../../config/config.js'
import { AmqpModule } from '../../packages/amqp/amqp.module.js'
import { LoggerModule } from '../../packages/logger/logger.module.js'
import { EventEmitterModule } from '../event-emitter/event-emitter.module.js'
import { MessagesConsumer } from './interfaces/consumer.interface.js'
import { MessagesPublisher } from './interfaces/publisher.interface.js'
import { MessageBrokerConsumer } from './messages-consumer.js'
import { MessageBrokerPublisher } from './messages-publisher.js'

export type MessageBrokerModule = {
    publisher: MessagesPublisher
    consumer: MessagesConsumer
}

type Deps = {
    amqp: AmqpModule
    config: Config
    logger: LoggerModule
    eventEmitter: EventEmitterModule
}

export const messageBrokerModule = ({
    config,
    logger,
    amqp,
    eventEmitter,
}: Deps): MessageBrokerModule => {
    const { queues, exchangers } = config.messageBroker

    const consumer = new MessageBrokerConsumer({
        queues,
        amqp: amqp.connection,
        logger: logger.instance,
        eventEmitter: eventEmitter.emitter,
    })
    const publisher = new MessageBrokerPublisher({
        exchangers,
        amqp: amqp.connection,
        logger: logger.instance,
        eventEmitter: eventEmitter.emitter,
    })

    return { consumer, publisher }
}
