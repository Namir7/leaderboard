import { container } from './container.js'
import { createServer } from './server.js'

const {
    config,
    logger,
    healthcheck,
    wins,
    messageBroker,
} = container

const bootstrap = async () => {
    const { host, port, nodeEnv } = config.app

    const healthController = healthcheck.controller
    const winsController = wins.controller
    const { broker } = messageBroker

    const server = await createServer({
        nodeEnv,
        logger: logger.instance,
        healthController,
        winsController,
    })

    try {
        server.listen({ host, port })
        await broker.connect(config.rmq)
        await broker.listen()

        logger.instance.warn(`http-server listening on port ${port}`)
    } catch (error) {
        logger.instance.fatal(error)
    }
}

// process.on('SIGINT', async () => {})

bootstrap()
