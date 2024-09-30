import { WinResponseSchema } from './shared.js'

export const topActualWinsSchema = {
    description: 'Get amount and timestamp of top wins for specified period',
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
            description: 'Top win by specified period',
            ...WinResponseSchema,
            nullable: true,
        },
    },
}

/** @deprecated */
export const topWinAmountSchema = {
    description: 'Get amount and timestamp of top wins for specified period',
    deprecated: true,
    tags: ['wins'],
    response: {
        200: {
            description: 'Top win by specified period',
            type: 'object',
            additionalProperties: {
                type: 'object',
                properties: {
                    value: { type: 'number' },
                    timestamp: { type: 'integer' },
                },
            },
        },
    },
}
