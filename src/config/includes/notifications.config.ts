type currency = string

export type NotificationsConfig = {
    minAmount: Record<currency, number>
    recipients: string[]
}

const minAmount = { RUB: Number(process.env.NOTIFY_MIN_LIMIT_RUB) || 100 }
const recipients = ['player', 'guest']

export const notificationsConfig: NotificationsConfig = {
    minAmount,
    recipients,
}
