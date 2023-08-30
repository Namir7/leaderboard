import type { FastifyInstance } from 'fastify'
import type { TCurrency } from '../schemas/types/currency.js'
import { getTopWinners, getLastWinners, getTopWinsSchema } from '../schemas/winners.js'

export default async (srv: FastifyInstance) => {
    const { app } = srv

    srv.route<{ Params: TCurrency }>({
        method: 'GET',
        url: '/topWinnersByCurrency/:currency',
        schema: getTopWinners,
        async handler(req) {
            const { currency } = req.params
            return app.getTopWinnersByCurrency(currency)
        },
    })

    srv.route<{ Params: TCurrency }>({
        method: 'GET',
        url: '/lastWinnersByCurrency/:currency',
        schema: getLastWinners,
        async handler(req) {
            const { currency } = req.params
            return app.getLastWinnersByCurrency(currency)
        },
    })

    srv.route({
        method: 'GET',
        url: '/topWins',
        schema: getTopWinsSchema,
        async handler() {
            return app.getTopWins()
        },
    })
}
