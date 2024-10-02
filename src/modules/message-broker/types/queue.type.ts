import { Options } from 'amqplib'

export type AmqpQueue = {
    name: string
    direction: 'consumer' | 'publisher'
    opts?: Options.AssertQueue
    // bindFanout?: boolean
}
