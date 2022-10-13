import assert from 'assert'
import { NotFound } from '../../errors/index.js'
import { IGamesService } from '../../interface/infra/httpClient/games.js'
import { IGamesController } from '../../interface/controllers/games.js'
import { TRMGGame } from '../../types/index.js'
import { memoize } from '../../common/index.js'

export class GamesController implements IGamesController {
    private cacheProvidersGames
    private cacheRMGGames
    private service: IGamesService

    constructor({ service } : { service: IGamesService }) {
        this.service = service
        this.cacheProvidersGames = memoize<Array<{ id: string, uuid: string }>>(this.service.getProvidersGames.bind(this.service))
        this.cacheRMGGames = memoize<TRMGGame>(this.service.getRMGGame.bind(this.service))
    }

    private async getProviderGame({ provider, uuid } : { provider: string, uuid: string }) {
        let games = await this.cacheProvidersGames(provider)
        let game = games.find(game => game.uuid === uuid)
        if (!game) {
            this.cacheProvidersGames = memoize(this.service.getProvidersGames)
            games = await this.cacheProvidersGames(provider)
            game = games.find(game => game.uuid === uuid)
            assert(game, new NotFound('The game was not found in the list of games by provider'))
        }
        return game
    }

    async getGame({ provider, uuid } : { provider: string, uuid: string }) {
        const { id: gameId } = await this.getProviderGame({ provider, uuid })
        const game = await this.cacheRMGGames(gameId)
        return game
    }
}
