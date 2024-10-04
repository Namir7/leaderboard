import { AmpqExchanger, AmqpQueue } from '../../modules/message-broker/types/queue.type'

export type QueuesConfig = {
    notifications: AmpqExchanger
    wins: AmqpQueue

    queues: AmqpQueue[]
    exchangers: AmpqExchanger[]
}

const notifications: AmpqExchanger = {
    name: process.env.NOTIFICATIONS_EXCHANGER || 'notifications',
    type: 'direct',
    opts: { durable: false },
}

const wins: AmqpQueue = {
    name: process.env.WINS_QUEUE || 'win-event-consumer.events',
    opts: { durable: true },
}

const queues = [
    wins,
]

const exchangers = [
    notifications,
]

export const messageBrokerConfig: QueuesConfig = {
    notifications,
    wins,

    queues,
    exchangers,
}
