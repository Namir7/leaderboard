import { Channel } from 'amqplib'
import { RmqConfig } from '../../config/includes/rmq.config'
import { createChannel } from './rmq'
import { LoggerModule } from '../logger/logger.module'

export type RmqModule = {
    channel: Channel
}

type Deps = {
    config: RmqConfig
    logger: LoggerModule
}

export const rmqModule = async ({ config, logger }: Deps): Promise<RmqModule> => {
    // eslint-disable-next-line
    const channel = await (async () => {
        try {
            const c = await createChannel({
                host: config.host,
                port: config.port,
                user: config.username,
                pass: config.password,
            })

            return c
        } catch (e) {
            logger.instance.error('problem with rabbitmq')
            logger.instance.error(e)
            process.exit(1)
        }
    })()

    return { channel }
}
