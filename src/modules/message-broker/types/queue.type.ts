import { Options } from 'amqplib'

export type AmqpQueue = {
    name: string
    opts?: Options.AssertQueue
}

export type AmpqExchanger = {
    name: string
    type: 'direct' | 'topic' | 'headers' | 'fanout'
    opts?: Options.AssertExchange
}
