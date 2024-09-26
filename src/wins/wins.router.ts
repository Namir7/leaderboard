import type { FastifyInstance } from 'fastify'
import { lastWinsSchema } from './schemas/get-last-wins.schema.js'
import { topActualWinsSchema } from './schemas/get-top-actual-wins.schema.js'
import { topWinsSchema } from './schemas/get-top-wins.schema.js'

export const winsRouter = async (srv: FastifyInstance) => {
    const { winsController: controller } = srv

    srv.route<{ Params: { currency: string }}>({
        method: 'GET',
        url: '/topWinnersByCurrency/:currency',
        schema: topWinsSchema,
        handler: req => controller.getTopWins(req.params.currency),
    })

    srv.route<{ Params: { currency: string }}>({
        method: 'GET',
        url: '/lastWinnersByCurrency/:currency',
        schema: lastWinsSchema,
        handler: req => controller.getLastWins(req.params.currency),
    })

    srv.route({
        method: 'GET',
        url: '/topWins',
        schema: topActualWinsSchema,
        handler: () => controller.getTopActualWins(),
    })
}
