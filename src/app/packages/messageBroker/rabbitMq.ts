import ampq, { Channel } from 'amqplib'

export default async ({ username, password, host, port }): Promise<Channel> => {
    const AMQP_URL = `amqp://${username}:${password}@${host}:${port}`
    const connection = await ampq.connect(AMQP_URL)
    return connection.createChannel()
}
