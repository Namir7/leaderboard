import fastify from 'fastify'
import { TypeBoxTypeProvider } from '@fastify/type-provider-typebox'
import server from './server.js'
import type { App } from '../app/index.js'
// import { TopWinsService } from '../refactor/services/top-wins.service.js'

type Options = {
    app: App
    nodeEnv: string
    // topWins: TopWinsService
}

export default async (opts: Options) => {
    const { app, nodeEnv } = opts
    const srv = fastify({ logger: false })
        .withTypeProvider<TypeBoxTypeProvider>()
    await srv.register(server, { app, nodeEnv })

    return srv
}
