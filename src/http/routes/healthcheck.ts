import { FastifyInstance } from 'fastify'

export default async (srv: FastifyInstance) => {
    const { app } = srv

    srv.route({
        method: 'GET',
        url: '/',
        async handler(req) {
            return app.getHealth()
        }
    })
}
