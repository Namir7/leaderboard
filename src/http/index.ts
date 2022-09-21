import fastify from 'fastify'
import { TypeBoxTypeProvider } from '@fastify/type-provider-typebox'
import server from './server.js'

export default async (app: any) => {
    const srv = fastify({ logger: false })
        .withTypeProvider<TypeBoxTypeProvider>()
    await srv.register(server, { app })

    return srv
}
