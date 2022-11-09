import { Currency } from './types/currency.js'
import { Winners } from './types/winners.js'

export const getTopWinners = {
    description: 'Get top winners by currency',
    tags: ['winners'],
    params: Currency,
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

export const getLastWinners = {
    description: 'Get last winners by currency',
    tags: ['winners'],
    params: Currency,
    response: {
        503: {
            type: 'object',
            description: 'Service Unavailable',
            properties: { message: { type: 'string' } },
            required: ['message'],
        },
        200: {
            description: 'Last winners',
            ...Winners,
        },
    },
}
