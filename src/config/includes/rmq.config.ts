export type RmqConfig = {
    host: string
    port: number
    username?: string
    password?: string
    retryTimeout: number
}

const host = process.env.RMQ_HOST
const port = Number(process.env.RMQ_PORT ?? 5672)
const username = process.env.RMQ_USERNAME
const password = process.env.RMQ_PASSWORD
const retryTimeout = Number(process.env.RMQ_RETRY_TIMEOUT) || 5000

export const rmqConfig: RmqConfig = {
    host,
    port,
    username,
    password,
    retryTimeout,
}
