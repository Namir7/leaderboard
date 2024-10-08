import { Config } from '../../config/config.js'
import { createLogger, Logger } from './logger.js'

export type LoggerModule = {
    instance: Logger
}

type Deps = {
    config: Config
}

export const loggerModule = ({ config }: Deps): LoggerModule => {
    const instance = createLogger({ logLevel: config.app.logLevel })

    return { instance }
}
