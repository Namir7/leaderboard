import { Connection, Channel } from 'amqplib-as-promised'

export default async ({ AMQP_URL }): Promise<Channel> => {
    const connection = new Connection(AMQP_URL)
    await connection.init()
    return connection.createChannel()
}
