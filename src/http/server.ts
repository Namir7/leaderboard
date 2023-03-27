import { FastifyInstance } from 'fastify'
import swagger from './plugins/swagger.js'
import router from './routes/index.js'
import { App } from '../app/index.js'
import { errorHandler } from './plugins/errorHandler.js'
import healthcheck from './routes/healthcheck.js'

declare module 'fastify' {
    interface FastifyInstance {
        app: App
    }
}

export default async (instance:FastifyInstance, opts:{ app: App, nodeEnv: string }) => {
    instance.decorate('app', opts.app)
    await instance.setErrorHandler(errorHandler)
    if (opts.nodeEnv !== 'prod') await instance.register(swagger)
    await instance.register(router, { prefix: '/' })
    await instance.register(healthcheck, { prefix: '/healthcheck' })
    const { logger } = opts.app
    instance.addHook('onSend', async (request, reply, payload) => {
        logger.info(`RES(${reply.statusCode}): ${payload} `)
        return payload
    })
}
