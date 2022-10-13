import { FastifyInstance } from 'fastify'
import swagger from './plugins/swagger.js'
import sensible from './plugins/sensible.js'
import router from './routes/index.js'
import { App } from '../app/implementation/index.js'

declare module 'fastify' {
    // eslint-disable-next-line no-unused-vars
    interface FastifyInstance {
        app: App
    }
}

export default async (instance:FastifyInstance, opts:{ app: App }) => {
    instance.decorate('app', opts.app)
    await instance.register(sensible)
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
