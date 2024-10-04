import { Channel } from 'amqplib'
import EventEmitter2 from 'eventemitter2'
import { AmqpConnection } from '../../packages/amqp/amqp-connection.js'
import { Logger } from '../../packages/logger/logger.js'
import { MessagesPublisher } from './interfaces/publisher.interface.js'
import { AmpqExchanger } from './types/queue.type.js'
import { AmqpEvents } from '../../packages/amqp/events/amqp.events.js'

type Container = {
    amqp: AmqpConnection
    logger: Logger
    exchangers: AmpqExchanger[]
    eventEmitter: EventEmitter2
}

export class MessageBrokerPublisher implements MessagesPublisher {
    private logger: Logger

    private channel: Channel
    private exchangers: string[] = []

    constructor(container: Container) {
        this.logger = container.logger
        this.exchangers = container.exchangers.map(({ name }) => name)

        container.eventEmitter.on(AmqpEvents.connected, async () => {
            this.channel = container.amqp.channel
        })
    }

    async publish<P>(exchanger: string, routingKey: string, payload: P) {
        if (!this.exchangers.includes(exchanger)) {
            throw new Error(`Exchanger not defined: ${exchanger}`)
        }

        try {
            if (!this.channel) return

            const data = JSON.stringify(payload)
            const buffer = Buffer.from(data)

            await this.channel.publish(exchanger, routingKey, buffer)
        } catch (error) {
            const payloadStr = JSON.stringify(payload)

            this.logger.error(`Error while sending message to ${exchanger}. Payload: ${payloadStr}`)
        }
    }
}
