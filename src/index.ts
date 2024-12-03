import { container } from './container.js'
import { createServer } from './server.js'

const { config, logger, healthcheck, wins, games, amqp } = container

const bootstrap = async () => {
    const { host, port, nodeEnv } = config.app

    const healthController = healthcheck.controller
    const winsController = wins.controller
    const gamesController = games.controller

    const server = await createServer({
        nodeEnv,
        logger: logger.instance,
        healthController,
        winsController,
        gamesController,
    })

    try {
        server.listen({ host, port })
        await amqp.connection.connect(config.rmq)

        logger.instance.warn(`http-server listening on port ${port}`)
    } catch (error) {
        logger.instance.fatal(error)
    }
}

// process.on('SIGINT', async () => {})

bootstrap()
