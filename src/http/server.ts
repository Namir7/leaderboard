import { FastifyInstance } from 'fastify'
import swagger from './plugins/swagger.js'
import router from './routes/index.js'
import { App } from '../app/index.js'
import { errorHandler } from './plugins/errorHandler.js'

declare module 'fastify' {
    // eslint-disable-next-line no-unused-vars
    interface FastifyInstance {
        app: App
    }
}

export default async (instance:FastifyInstance, opts:{ app: App }) => {
    instance.decorate('app', opts.app)
    await instance.setErrorHandler(errorHandler)
    await instance.register(swagger)
    await instance.register(async srv => {
        await srv.register(router, { prefix: '/' })
    })
    const { logger } = opts.app
    instance.addHook('onSend', async (request, reply, payload) => {
        logger.info(`RES(${reply.statusCode}): ${payload} `)
        return payload
    })
}
