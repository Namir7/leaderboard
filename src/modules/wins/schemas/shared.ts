export const WinResponseSchema = {
    description: 'Win',
    type: 'object',
    properties: {
        player: {
            type: 'object',
            properties: {
                name: { type: 'string' },
                avatarUrl: { type: 'string' },
            },
        },
        game: {
            type: 'object',
            properties: {
                id: { type: 'string', format: 'uuid' },
                name: { type: 'string' },
                imageUrl: { type: 'string' },
                provider: { type: 'string' },
            },
        },
        win: {
            type: 'object',
            properties: {
                amount: { type: 'integer' },
                currency: { type: 'string' },
                timestamp: { type: 'integer' },
            },
        },
    },
}
