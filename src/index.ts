import { container } from './container.js'
import { createServer } from './server.js'

const {
    config,
    rmq,
    logger,
    healthcheck,
    wins,
    games,
} = container

const bootstrap = async () => {
    const { host, port, nodeEnv } = config.app

    const healthController = healthcheck.controller
    const winsController = wins.controller

    const { consumer } = games

    const server = await createServer({
        nodeEnv,
        logger: logger.instance,
        healthController,
        winsController,
    })

    try {
        server.listen({ host, port })

        await consumer.bindChannel(rmq.channel)
        await consumer.listen()

        logger.instance.warn(`http-server listening on port ${port}`)
    } catch (error) {
        logger.instance.fatal(error)
    }
}

// process.on('SIGINT', async () => {})

bootstrap()
