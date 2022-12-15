import fastify from 'fastify'
import { TypeBoxTypeProvider } from '@fastify/type-provider-typebox'
import server from './server.js'
import type { App } from '../app/index.js'

export default async (opts: { app: App, nodeEnv: string }) => {
    const { app, nodeEnv } = opts
    const srv = fastify({ logger: false })
        .withTypeProvider<TypeBoxTypeProvider>()
    await srv.register(server, { app, nodeEnv })

    return srv
}
