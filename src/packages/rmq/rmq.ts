import amqp, { Channel } from 'amqplib'

type Options = {
    user: string
    pass: string
    host: string
    port: number
}

export const createChannel = async ({ user, pass, host, port }: Options): Promise<Channel> => {
    const url = `amqp://${user}:${pass}@${host}:${port}`
    const connection = await amqp.connect(url)
    return connection.createChannel()
}
