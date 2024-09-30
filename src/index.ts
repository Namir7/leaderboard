import { container } from './container.js'
import { createServer } from './server.js'

const {
    config,
    rmq,
    logger,
    healthcheck,
    wins,
} = container

const bootstrap = async () => {
    const { host, port, nodeEnv } = config.app

    const healthController = healthcheck.controller
    const winsController = wins.controller

    const server = await createServer({
        nodeEnv,
        logger: logger.instance,
        healthController,
        winsController,
    })

    try {
        server.listen({ host, port })

        await wins.consumer.bindChannel(rmq.channel)
        await wins.consumer.listen()

        logger.instance.warn(`http-server listening on port ${port}`)
    } catch (error) {
        logger.instance.fatal(error)
    }
}

// process.on('SIGINT', async () => {})

bootstrap()
