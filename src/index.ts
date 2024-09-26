import { container } from './container.js'
import { createServer } from './server.js'

const {
    channel,
    logger,
    httpOpts,
    nodeEnv,
    healthcheck,
    wins,
} = container

const bootstrap = async () => {
    const server = await createServer({
        nodeEnv,
        logger: logger.instance,
        healthController: healthcheck.controller,
        winsController: wins.controller,
    })

    try {
        server.listen(httpOpts)

        await wins.consumer.bindChannel(channel)
        await wins.consumer.listen()

        logger.instance.warn(`http-server listening on port ${httpOpts.port}`)
    } catch (error) {
        logger.instance.fatal(error)
    }
}

// process.on('SIGINT', async () => {})

bootstrap()
