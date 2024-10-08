import { WinResponseSchema } from './shared.js'

export const topWinsSchema = {
    description: 'Get top wins for all time',
    tags: ['wins'],
    params: {
        type: 'object',
        properties: { currency: { type: 'string' } },
        required: ['currency'],
    },
    response: {
        503: {
            type: 'object',
            description: 'Service Unavailable',
            properties: { message: { type: 'string' } },
            required: ['message'],
        },
        200: {
            description: 'Top winners',
            type: 'array',
            items: { ...WinResponseSchema },
        },
    },
}

/** @deprecated */
export const topWinnersByCurrencySchema = {
    ...topWinsSchema,
    deprecated: true,
}
