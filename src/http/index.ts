import fastify from 'fastify'
import { TypeBoxTypeProvider } from '@fastify/type-provider-typebox'
import server from './server.js'
import { WinsController } from '../wins/wins.controller.js'
import { ILogger } from '../packages/logger/ILogger.js'
import { HealthController } from '../healthcheck/health.controller.js'

type Options = {
    logger: ILogger
    winsController: WinsController
    healthController: HealthController
    nodeEnv: string
}

export default async ({
    nodeEnv,
    logger,
    healthController,
    winsController,
}: Options) => {
    const srv = fastify({ logger: false })
        .withTypeProvider<TypeBoxTypeProvider>()
    await srv.register(server, {
        nodeEnv,
        healthController,
        winsController,
        logger,
    })

    return srv
}
