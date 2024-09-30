export type RmqConfig = {
    host: string
    port: number
    username?: string
    password?: string
}

const host = process.env.RMQ_HOST
const port = Number(process.env.RMQ_PORT ?? 5672)
const username = process.env.RMQ_USERNAME
const password = process.env.RMQ_PASSWORD

export const rmqConfig: RmqConfig = {
    host,
    port,
    username,
    password,
}
