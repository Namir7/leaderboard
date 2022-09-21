import pino, { Logger } from 'pino'

const AVALIBLE_LEVELS = [
    'fatal',
    'error',
    'warn',
    'info',
    'debug',
    'trace',
]
const DEFAULT_LEVEL = 'info'

export default ({ logLevel }): Logger => {
    let level = logLevel.toLowerCase()
    if (!AVALIBLE_LEVELS.includes(logLevel)) level = DEFAULT_LEVEL

    return pino({
        transport: {
            target: 'pino-pretty',
            options: {
                colorize: true,
                level,
                translateTime: 'HH:MM:ss Z',
                ignore: 'pid,hostname',
            },
        },
    })
}
