import fastify, { FastifyInstance } from 'fastify'
import { exceptionFilterPlugin } from './common/exceptions-filter.js'
import { HealthController } from './modules/healthcheck/health.controller.js'
import { healthRouter } from './modules/healthcheck/health.router.js'
import { Logger } from './packages/logger/logger.js'
import { swaggerPlugin } from './packages/swagger/swagger.js'
import { WinsController } from './modules/wins/wins.controller.js'
import { winsRouter } from './modules/wins/wins.router.js'

declare module 'fastify' {
    interface FastifyInstance {
        winsController: WinsController
        healthController: HealthController
    }
}

type Args = {
    winsController: WinsController
    healthController: HealthController
    logger: Logger
    nodeEnv: string
}

export const createServer = async (args: Args) => {
    const server = fastify({ logger: false })

    await server.register(async (instance: FastifyInstance) => {
        // register controllers
        instance.decorate('winsController', args.winsController)
        instance.decorate('healthController', args.healthController)

        // register plugins
        await instance.setErrorHandler(exceptionFilterPlugin)
        if (args.nodeEnv !== 'prod') {
            await instance.register(swaggerPlugin)
        }

        // register routes
        await instance.register(winsRouter, { prefix: '/' })
        await instance.register(healthRouter, { prefix: '/healthcheck' })

        instance.addHook('onSend', async (_, reply, payload) => {
            args.logger.info(`RES(${reply.statusCode}): ${payload} `)
            return payload
        })
    })

    return server
}
