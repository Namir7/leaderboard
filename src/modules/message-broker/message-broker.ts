import amqp, { Channel, Connection, ConsumeMessage } from 'amqplib'
import { Logger } from '../../packages/logger/logger.js'
import { RmqConfig } from '../../config/includes/rmq.config.js'
import { sleep } from '../../utils/sleep.js'
import { AmpqExchanger, AmqpQueue } from './types/queue.type.js'

type MessageResolver = {
    queue: string
    eventName: string
    handler: (...args: any[]) => any
}

type Container = {
    queues: AmqpQueue[]
    exchangers: AmpqExchanger[]
    logger: Logger
}

export class MessageBroker {
    public isConnected: boolean = false

    private consumeQueues: string[] = []
    private publishExchangers: string[] = []

    private connection: Connection
    private channel: Channel
    private resolvers: MessageResolver[] = []

    private logger: Logger

    // used only while bind queues ( inside connect )
    private _queues: AmqpQueue[]
    // private _exchangers: AmpqExchanger[]

    constructor(container: Container) {
        this.logger = container.logger
        this._queues = container.queues
        // this._exchangers = container.exchangers

        this.consumeQueues = container.queues.map(({ name }) => name)
        this.publishExchangers = container.exchangers.map(({ name }) => name)
    }

    async connect(config: RmqConfig) {
        const { username, password, host, port, retryTimeout } = config
        const url = `amqp://${username}:${password}@${host}:${port}`

        try {
            this.connection = await amqp.connect(url)

            this.channel = await this.connection.createChannel()
        } catch (error) {
            this.logger.error('Error while amqp connect')
            await sleep(retryTimeout)
            await this.connect(config)
        }

        /* eslint-disable-next-line */
        for (const { name, opts } of this._queues) {
            await this.channel.assertQueue(name, opts)
        }

        // /* eslint-disable-next-line */
        // for (const { name, type, opts } of this._exchangers) {
        //     await this.channel.assertExchange(name, type, opts)
        // }

        this.logger.warn('Message broker Connected')
        this.isConnected = true

        this.connection.on('close', async () => {
            this.isConnected = false
            this.logger.info('Amqp connection closed')
            await sleep(retryTimeout)
            await this.connect(config)
            await this.listen()
        })
    }

    async listen() {
        try {
            if (!this.channel) return

            this.consumeQueues.forEach(queue => {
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
    ): void {
        if (!this.consumeQueues.includes(queue)) {
            throw new Error(`Unknown queue provided: ${queue}`)
        }

        this.resolvers.push({
            eventName,
            queue,
            handler,
        })
    }

    async sendMessage<P>(exchanger: string, routingKey: string, payload: P) {
        if (!this.publishExchangers.includes(exchanger)) {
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

    /**
     * @description returns function to pass inside channel.consume()
    */
    private handleMessage(queue: string): (msg: ConsumeMessage) => Promise<void> {
        return async (msg: ConsumeMessage) => {
            try {
                const payload = this.parseMessage(msg)

                this.logger.warn(`Got message from rmq: ${JSON.stringify(payload)}`)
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
