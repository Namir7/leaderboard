import { createLogger, Logger } from './logger.js'

export type LoggerModule = {
    instance: Logger
}

type Deps = {
    config: {
        level: string
    }
}

export const loggerModule = ({ config: loggerConfig }: Deps): LoggerModule => {
    const instance = createLogger({ logLevel: loggerConfig.level })

    return { instance }
}
