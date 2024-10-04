import { Channel, connect, Connection } from 'amqplib'
import EventEmitter2 from 'eventemitter2'
import { RmqConfig } from '../../config/includes/rmq.config.js'
import { sleep } from '../../utils/sleep.js'
import { Logger } from '../logger/logger.js'
import { AmqpEvents } from './events/amqp.events.js'

type Container = {
    logger: Logger
    eventEmitter: EventEmitter2
}

export class AmqpConnection {
    public connection: Connection
    public channel: Channel
    public isConnected: boolean = false

    private logger: Logger
    private eventEmitter: EventEmitter2

    constructor(container: Container) {
        this.logger = container.logger
        this.eventEmitter = container.eventEmitter
    }

    async connect(config: RmqConfig) {
        const { username, password, host, port, retryTimeout } = config
        const url = `amqp://${username}:${password}@${host}:${port}`

        try {
            this.connection = await connect(url)

            this.channel = await this.connection.createChannel()
        } catch (error) {
            this.logger.error('Error while amqp connect')
            await sleep(retryTimeout)
            await this.connect(config)
        }

        this.logger.info('Message broker Connected')
        this.isConnected = true
        this.eventEmitter.emit(AmqpEvents.connected)

        this.connection.on('close', async () => {
            this.isConnected = false
            this.logger.warn('Amqp connection closed')
            await sleep(retryTimeout)
            await this.connect(config)
        })
    }
}
