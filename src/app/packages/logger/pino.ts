import pino from 'pino'
import { ILogger } from '../../interface/ILogger.js'

const AVAILABLE_LEVELS = [
    'fatal',
    'error',
    'warn',
    'info',
    'debug',
    'trace',
]
const DEFAULT_LEVEL = 'info'

export default ({ logLevel }): ILogger => {
    let level = logLevel.toLowerCase()
    if (!AVAILABLE_LEVELS.includes(logLevel)) level = DEFAULT_LEVEL

    return pino({
        level,
        transport: {
            target: 'pino-pretty',
            options: {
                colorize: true,
                translateTime: 'HH:MM:ss Z',
                ignore: 'pid,hostname',
            },
        },
    })
}
