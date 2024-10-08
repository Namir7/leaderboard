import { Channel, ConsumeMessage } from 'amqplib'
import EventEmitter2 from 'eventemitter2'
import { Logger } from '../../packages/logger/logger.js'
import { MessagesConsumer } from './interfaces/consumer.interface.js'
import { AmqpQueue } from './types/queue.type.js'
import { AmqpEvents } from '../../packages/amqp/events/amqp.events.js'
import { AmqpConnection } from '../../packages/amqp/amqp-connection.js'

type MessageResolver = {
    queue: string
    eventName: string
    handler: (...args: any[]) => any
}

type Container = {
    amqp: AmqpConnection
    queues: AmqpQueue[]
    logger: Logger
    eventEmitter: EventEmitter2
}

export class MessageBrokerConsumer implements MessagesConsumer {
    public readonly queues: string[] = []

    private logger: Logger
    private channel: Channel

    private resolvers: MessageResolver[] = []
    // used only while bind queues ( inside connect )
    private _queues: AmqpQueue[]

    constructor(container: Container) {
        this.logger = container.logger

        this._queues = container.queues
        this.queues = container.queues.map(({ name }) => name)

        container.eventEmitter.on(AmqpEvents.connected, async () => {
            this.channel = container.amqp.channel
            await this.consume()
        })
    }

    async consume() {
        /* eslint-disable-next-line */
        for (const { name, opts } of this._queues) {
            await this.channel.assertQueue(name, opts)
        }

        try {
            if (!this.channel) return

            this.queues.forEach(queue => {
                this.channel.consume(queue, this.handleMessage(queue), { noAck: true })
            })
        } catch (err: any) {
            this.logger.error(`Error while listen queue: ${JSON.stringify(err)}`)
        }
    }

    registerResolver<P>(
        queue: string,
        eventName: string,
        handler: (payload: P) => void | Promise<void>,
    ) {
        if (!this.queues.includes(queue)) {
            throw new Error(`Unknown queue provided: ${queue}`)
        }

        this.resolvers.push({
            eventName,
            queue,
            handler,
        })
    }

    /**
     * @description returns function to pass inside channel.consume()
    */
    private handleMessage(queue: string): (msg: ConsumeMessage) => Promise<void> {
        return async (msg: ConsumeMessage) => {
            try {
                const payload = this.parseMessage(msg)

                this.logger.info(`Got message from rmq: ${JSON.stringify(payload)}`)
                const consumers = this.resolvers.filter(
                    consumer => consumer.eventName === payload.type && queue === consumer.queue,
                )

                /* eslint-disable-next-line */
                    for (const { handler } of consumers) {
                    await handler(payload)
                }
            } catch (error) {
                const content = msg.content.toString()

                this.logger.error(`Error while handle message: ${error}, ${content}`)
            }
        }
    }

    /* eslint-disable-next-line class-methods-use-this */
    private parseMessage(msg: ConsumeMessage) {
        return JSON.parse(msg.content.toString())
    }
}
