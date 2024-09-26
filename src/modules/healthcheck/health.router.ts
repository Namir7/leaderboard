import { FastifyInstance } from 'fastify'
import { healthSchema } from './schemas/get-health.schema.js'

export const healthRouter = async (srv: FastifyInstance) => {
    const { healthController: controller } = srv

    srv.route({
        method: 'GET',
        url: '/',
        schema: healthSchema,
        handler: () => controller.getHealth(),
    })
}
