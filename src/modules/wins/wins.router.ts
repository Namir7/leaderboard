import type { FastifyInstance } from 'fastify'
import { lastWinsSchema, lastWinnersByCurrencySchema } from './schemas/get-last-wins.schema.js'
import { topActualWinsSchema, topWinAmountSchema } from './schemas/get-top-actual-wins.schema.js'
import { topWinsSchema, topWinnersByCurrencySchema } from './schemas/get-top-wins.schema.js'

export const winsRouter = async (srv: FastifyInstance) => {
    const { winsController: controller } = srv

    srv.route<{ Params: { currency: string }}>({
        method: 'GET',
        url: '/top-wins/:currency',
        schema: topWinsSchema,
        handler: req => controller.getTopWins(req.params.currency),
    })

    srv.route<{ Params: { currency: string } }>({
        method: 'GET',
        url: '/last-wins/:currency',
        schema: lastWinsSchema,
        handler: req => controller.getLastWins(req.params.currency),
    })

    srv.route<{ Params: { currency: string } }>({
        method: 'GET',
        url: '/top-actual-win/:currency',
        schema: topActualWinsSchema,
        handler: req => controller.getTopActualWin(req.params.currency),
    })

    /** @deprecated */
    srv.route<{ Params: { currency: string }}>({
        method: 'GET',
        url: '/topWinnersByCurrency/:currency',
        schema: topWinnersByCurrencySchema,
        handler: req => controller.getTopWins(req.params.currency),
    })

    /** @deprecated */
    srv.route<{ Params: { currency: string }}>({
        method: 'GET',
        url: '/lastWinnersByCurrency/:currency',
        schema: lastWinnersByCurrencySchema,
        handler: req => controller.getLastWins(req.params.currency),
    })

    /** @deprecated */
    srv.route({
        method: 'GET',
        url: '/topWins',
        schema: topWinAmountSchema,
        handler: () => controller.getTopActualWinAmount(),
    })
}
