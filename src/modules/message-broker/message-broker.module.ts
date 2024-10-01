import { LoggerModule } from '../../packages/logger/logger.module.js'
import { MessageBroker } from './message-broker.js'
import { AmqpQueue } from './types/queue.type.js'

export type MessageBrokerModule = {
    broker: MessageBroker
}

type Deps = {
    queues: AmqpQueue[]
    fanoutQueue: string
    logger: LoggerModule
}

export const messageBrokerModule = ({
    queues,
    fanoutQueue,
    logger,
}: Deps): MessageBrokerModule => {
    const broker = new MessageBroker({ fanoutQueue, queues, logger: logger.instance })

    return { broker }
}
