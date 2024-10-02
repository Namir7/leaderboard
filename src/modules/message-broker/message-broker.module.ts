import { LoggerModule } from '../../packages/logger/logger.module.js'
import { MessageBroker } from './message-broker.js'
import { AmpqExchanger, AmqpQueue } from './types/queue.type.js'

export type MessageBrokerModule = {
    broker: MessageBroker
}

type Deps = {
    queues: AmqpQueue[]
    exchangers: AmpqExchanger[]
    logger: LoggerModule
}

export const messageBrokerModule = ({
    queues,
    exchangers,
    logger,
}: Deps): MessageBrokerModule => {
    const broker = new MessageBroker({ queues, exchangers, logger: logger.instance })

    return { broker }
}
