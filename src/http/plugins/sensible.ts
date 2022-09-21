import fastifySensible from '@fastify/sensible'
import fp from 'fastify-plugin'
import { BadRequest, Forbidden, NotFound, NotImplemented } from '../../app/errors/index.js'

export default fp(async instance => {
    await instance.register(fastifySensible, { errorHandler: true })
    const { logger } = instance.app
    instance.setErrorHandler((error, request, reply) => {
        switch (error.constructor) {
            case NotImplemented:
                reply.code(501)
                break
            case Forbidden:
                reply.code(403)
                break
            case BadRequest:
                reply.code(400)
                break
            case NotFound:
                reply.code(404)
                break
            default:
                reply.code(Number(error.code ?? error.statusCode) || 500)
        }
        logger.error(error)
        reply.send({ message: error.message })
    })
})
