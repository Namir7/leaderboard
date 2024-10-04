export const healthSchema = {
    description: 'Get health',
    tags: ['health'],
    response: {
        200: {
            description: 'Get healthcheck',
            type: 'object',
            properties: {
                serviceName: { type: 'string' },
                status: { type: 'string' },
                reason: { type: 'string' },
                lastChecked: { type: 'string' },
                details: {
                    type: 'object',
                    properties: {
                        memory: {
                            type: 'object',
                            properties: {
                                rss: { type: 'string' },
                                heapTotal: { type: 'string' },
                                heapUsed: { type: 'string' },
                                external: { type: 'string' },
                                arrayBuffers: { type: 'string' },
                            },
                        },
                        dependencies: {
                            type: 'array',
                            items: {
                                type: 'object',
                                properties: {
                                    name: { type: 'string' },
                                    status: { type: 'string' },
                                    reason: { type: 'string' },
                                    url: { type: 'string' },
                                },
                            },
                        },
                    },
                },
            },
        },
    },
}
