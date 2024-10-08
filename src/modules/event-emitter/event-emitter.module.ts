import EventEmitter2 from 'eventemitter2'
import { createEventEmitter } from './event-emitter.js'

export type EventEmitterModule = {
    emitter: EventEmitter2
}

export const eventEmitterModule = (): EventEmitterModule => {
    const emitter = createEventEmitter()

    return { emitter }
}
