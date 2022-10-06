import { FastifyInstance } from 'fastify'
import { Static, Type } from '@sinclair/typebox'

const Currency = Type.Object({ currency: Type.String() })

const Winner = Type.Object({
    player: Type.Object({
        id: Type.String({ type: 'uuid' }),
        name: Type.String(),
        avatarUrl: Type.String(),
    }),
    game: Type.Object({
        id: Type.String(),
        name: Type.String(),
        imageUrl: Type.String(),
        provider: Type.String(),
    }),
    win: Type.Object({
        amount: Type.Number(),
        currency: Type.String(),
        sessionId: Type.String(),
        transactionId: Type.String(),
        timestamp: Type.Number(),
    }),
})

const Winners = Type.Array(Winner)
type CurrencyType = Static<typeof Currency>

const getTopWinnersSchema = {
    description: 'Get top winners by currency',
    tags: ['winners'],
    params: Type.Object({ currency: Type.String() }),
    response: {
        503: {
            type: 'object',
            description: 'Service Unavailable',
            properties: { message: { type: 'string' } },
            required: ['message'],
        },
        200: {
            description: 'Top winners',
            ...Winners,
        },
    },
}

const getCurrencyWinnersSchema = {
    description: 'Get currency winners by currency',
    tags: ['winners'],
    params: Type.Object({ currency: Type.String() }),
    response: {
        503: {
            type: 'object',
            description: 'Service Unavailable',
            properties: { message: { type: 'string' } },
            required: ['message'],
        },
        200: {
            description: 'Currency winners',
            ...Winners,
        },
    },
}

export default async (srv: FastifyInstance) => {
    const { app } = srv

    srv.route<{ Params: CurrencyType }>({
        method: 'GET',
        url: '/topWinnersByCurrency/:currency',
        schema: getTopWinnersSchema,
        async handler(req) {
            const { currency } = req.params
            const winners = await app.getTopWinnersByCurrency(currency)
            return winners
        },
    })

    srv.route<{ Params: CurrencyType }>({
        method: 'GET',
        url: '/currencyWinnersByCurrency/:currency',
        schema: getCurrencyWinnersSchema,
        async handler(req) {
            const { currency } = req.params
            const winners = await app.getCurrentWinnersByCurrency(currency)
            console.log(winners)
            return winners
        },
    })
}
