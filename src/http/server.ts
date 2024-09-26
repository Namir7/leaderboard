import { FastifyInstance } from 'fastify'
import swagger from './plugins/swagger.js'
import { errorHandler } from './plugins/errorHandler.js'
import { WinsController } from '../wins/wins.controller.js'
import { ILogger } from '../packages/logger/ILogger.js'
import { HealthController } from '../healthcheck/health.controller.js'
import { winsRouter } from '../wins/wins.router.js'
import { healthRouter } from '../healthcheck/health.router.js'

declare module 'fastify' {
    interface FastifyInstance {
        winsController: WinsController
        healthController: HealthController
    }
}

type Args = {
    winsController: WinsController
    healthController: HealthController
    logger: ILogger
    nodeEnv: string
}

export default async (instance:FastifyInstance, args: Args) => {
    instance.decorate('controller', args.winsController)
    instance.decorate('health', args.healthController)
    await instance.setErrorHandler(errorHandler)
    if (args.nodeEnv !== 'prod') await instance.register(swagger)
    await instance.register(winsRouter, { prefix: '/' })
    await instance.register(healthRouter, { prefix: '/healthcheck' })
    const { logger } = args
    instance.addHook('onSend', async (_, reply, payload) => {
        logger.info(`RES(${reply.statusCode}): ${payload} `)
        return payload
    })
}
