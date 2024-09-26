const MaxWinResponseSchema = {
    type: 'object',
    properties: {
        value: { type: 'number' },
        timestamp: { type: 'integer' },
    },
}

export const topActualWinsSchema = {
    description: 'Get amount and timestamp of top wins for specified period',
    tags: ['wins'],
    response: {
        200: {
            description: 'Top win by specified period',
            type: 'object',
            additionalProperties: { ...MaxWinResponseSchema },
        },
    },
}
