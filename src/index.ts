import createServer from './http/index.js'
import {
    winsConsumer,
    winsController,
    healthController,
    logger,
    nodeEnv,
    httpOpts,
    rbChannel,
} from './container.js'

const bootstrap = async () => {
    const server = await createServer({
        winsController,
        healthController,
        logger,
        nodeEnv,
    })

    try {
        server.listen(httpOpts)

        await winsConsumer.bindChannel(rbChannel)
        await winsConsumer.listen()

        logger.warn(`http-server listening on port ${httpOpts.port}`)
    } catch (error) {
        logger.fatal(error)
    }
}

// process.on('SIGINT', async () => {})

bootstrap()
