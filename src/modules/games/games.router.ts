import { FastifyInstance } from 'fastify'
import { syncGamesSchema } from './schemas/sync-games.schema.js'

export const gamesRouter = async (srv: FastifyInstance) => {
    const { gamesController: controller } = srv

    srv.route<{}>({
        method: 'POST',
        url: '/sync',
        schema: syncGamesSchema,
        handler: req => controller.syncGames(req.headers as Record<string, string>),
    })
}
