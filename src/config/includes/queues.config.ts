export type QueuesConfig = {
    notifications: string
    wins: string
    winsFunout: string
}

const notifications = process.env.NOTIFICATIONS_QUEUE || 'notifications.role'
const wins = process.env.WINS_QUEUE || 'win-event-consumer-queue-1'
const winsFunout = process.env.WINS_FUNOUT_QUEUE || 'fanout-events-exchange'

export const queuesConfig: QueuesConfig = {
    notifications,
    wins,
    winsFunout,
}
