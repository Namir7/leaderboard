import amqp, { Channel } from 'amqplib'
import { RmqConfig } from '../../config/includes/rmq.config'

export const createChannel = async ({ username, password, host, port }: RmqConfig): Promise<Channel> => {
    const url = `amqp://${username}:${password}@${host}:${port}`
    const connection = await amqp.connect(url)
    return connection.createChannel()
}
