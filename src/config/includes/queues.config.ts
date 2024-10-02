import { AmqpQueue } from '../../modules/message-broker/types/queue.type'

export type QueuesConfig = {
    notifications: AmqpQueue
    wins: AmqpQueue
    // fanoutName: string
}

const notifications: AmqpQueue = {
    name: process.env.NOTIFICATIONS_QUEUE || 'notifications.role',
    direction: 'publisher',
}

const wins: AmqpQueue = {
    name: process.env.WINS_QUEUE || 'win-event-consumer.events',
    direction: 'consumer',
    opts: { durable: true },
    // bindFanout: false,
}

// const fanoutName = process.env.WINS_FUNOUT_QUEUE || 'fanout-events-exchange'

// const notifications = process.env.NOTIFICATIONS_QUEUE || 'notifications.role'
// const wins = process.env.WINS_QUEUE || 'win-event-consumer-queue-1'
// const fanout = process.env.WINS_FUNOUT_QUEUE || 'fanout-events-exchange'

export const queuesConfig: QueuesConfig = {
    notifications,
    wins,
    // fanoutName,
}
