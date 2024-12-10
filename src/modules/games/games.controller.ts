import { Forbidden } from '../../common/errors.js'
import { GamesService } from './services/games.service.js'

type Container = {
    service: GamesService
}

export class GamesController {
    private service: GamesService

    constructor(container: Container) {
        this.service = container.service
    }

    async syncGames(headers: Record<string, string>) {
        this.authGuard(headers, ['admin', 'sysop'])

        await this.service.syncGames()
    }

    private authGuard(headers: Record<string, string>, roles: string[]) {
        const id = headers['x-actor-id']
        const type = headers['x-actor-type']

        if (!id || !type || !roles.includes(type)) {
            throw new Forbidden()
        }
    }
}
