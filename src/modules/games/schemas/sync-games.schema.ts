export const syncGamesSchema = {
    description: 'Syncronize games from games service',
    tags: ['games'],
    security: [
        {
            actorType: [],
            actorId: [],
        },
    ],
    response: {
        200: {
            type: 'object',
            description: 'Successfully updated',
            properties: { url: { type: 'string' } },
            required: ['url'],
        },
        401: {
            type: 'object',
            description: 'Unauthorized',
            properties: { message: { type: 'string' } },
            required: ['message'],
        },
        403: {
            type: 'object',
            description: 'Forbidden',
            properties: { message: { type: 'string' } },
            required: ['message'],
        },
    },
}
