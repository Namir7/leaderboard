import fastify, { FastifyInstance } from 'fastify'
import { exceptionFilterPlugin } from './common/exceptions-filter.js'
import { GamesController } from './modules/games/games.controller.js'
import { gamesRouter } from './modules/games/games.router.js'
import { HealthController } from './modules/healthcheck/health.controller.js'
import { healthRouter } from './modules/healthcheck/health.router.js'
import { WinsController } from './modules/wins/wins.controller.js'
import { winsRouter } from './modules/wins/wins.router.js'
import { Logger } from './packages/logger/logger.js'
import { swaggerPlugin } from './packages/swagger/swagger.js'

declare module 'fastify' {
    interface FastifyInstance {
        winsController: WinsController
        healthController: HealthController
        gamesController: GamesController
    }
}

type Args = {
    winsController: WinsController
    healthController: HealthController
    gamesController: GamesController
    logger: Logger
    nodeEnv: string
}

export const createServer = async (args: Args) => {
    const server = fastify({ logger: false })

    await server.register(async (instance: FastifyInstance) => {
        // register controllers
        instance.decorate('winsController', args.winsController)
        instance.decorate('healthController', args.healthController)
        instance.decorate('gamesController', args.gamesController)

        // register plugins
        await instance.setErrorHandler(exceptionFilterPlugin)
        if (args.nodeEnv !== 'prod') {
            await instance.register(swaggerPlugin)
        }

        // register routes
        await instance.register(winsRouter, { prefix: '/' })
        await instance.register(healthRouter, { prefix: '/healthcheck' })
        await instance.register(gamesRouter, { prefix: '/games' })

        instance.addHook('onSend', async (_, reply, payload) => {
            args.logger.info(`RES(${reply.statusCode}): ${payload} `)
            return payload
        })
    })

    return server
}
