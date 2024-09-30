import { WinResponseSchema } from './shared.js'

export const lastWinsSchema = {
    description: 'Get last wins',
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
            description: 'Last wins',
            type: 'array',
            items: { ...WinResponseSchema },
        },
    },
}

/** @deprecated */
export const lastWinnersByCurrencySchema = {
    ...lastWinsSchema,
    deprecated: true,
}
