import fastifySwagger from '@fastify/swagger'
import fp from 'fastify-plugin'

export const swaggerPlugin = fp(async fastify => {
    fastify.register(fastifySwagger, {
        routePrefix: '/docs',
        swagger: {
            info: {
                title: 'Wins rating service',
                description: 'Testing the Fastify swagger API',
                version: '0.1.0',
            },
            basePath: process.env.SWAGGER_BASE_PATH || '',
            // host: '0.0.0.0:3000',
            schemes: ['http'],
            consumes: ['application/json'],
            produces: ['application/json'],
        },
        exposeRoute: true,

    })
})
