import pino from 'pino'

export interface Logger {
    fatal(msg: string | object): void
    error(msg: string | object): void
    warn(msg: string | object): void
    info(msg: string | object): void
    debug(msg: string | object): void
    trace(msg: string | object): void
    silent(msg: string | object): void
}

const AVAILABLE_LEVELS = [
    'fatal',
    'error',
    'warn',
    'info',
    'debug',
    'trace',
]
const DEFAULT_LEVEL = 'info'

export const createLogger = ({ logLevel }): Logger => {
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
