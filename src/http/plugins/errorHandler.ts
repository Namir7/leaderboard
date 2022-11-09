import { FastifyError, FastifyReply, FastifyRequest } from 'fastify'
import { BadRequest, Forbidden, NotFound, NotImplemented } from '../../app/errors/index.js'

export const errorHandler = (error: FastifyError, request: FastifyRequest, response: FastifyReply) => {
    switch (error.constructor) {
        case Error:
            response.status(error.statusCode ?? 500)
            return response.send(error.message ?? 'something wrong')
        case BadRequest:
            response.status(400)
            break
        case Forbidden:
            response.status(403)
            break
        case NotImplemented:
            response.status(501)
            break
        case NotFound:
            response.status(404)
            break
        default:
            response.status(500)
    }
    return response.send(error.message)
}
