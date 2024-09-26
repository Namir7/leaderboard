export const healthSchema = {
    description: 'Get health',
    tags: ['health'],
    response: {
        200: {
            description: 'Last wins',
            type: 'integer',
            nullable: true,
        },
    },
}
