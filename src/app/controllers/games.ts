import { NotFound } from '../errors/index.js'
import { IGamesCache } from '../memoryCache/games.js'
import { IGamesService } from '../service/games.js'
import { TRMGGame } from '../types/index.js'

export interface IGamesController {
    getGame: ({ provider, uuid } : { provider: string, uuid: string }) => Promise<TRMGGame>
}

export class GamesController implements IGamesController {
    private cache: IGamesCache
    private service: IGamesService

    constructor({ cache, service } : { cache: IGamesCache, service: IGamesService }) {
        this.cache = cache
        this.service = service
    }

    private async getProviderGame({ provider, uuid } : { provider: string, uuid: string }) {
        let game
        try {
            game = this.cache.getProviderGame({ provider, uuid })
            return game
        } catch (error) {
            let games
            switch (error.constructor) {
                case NotFound:
                    console.log(error.message)
                    games = await this.service.getProvidersGames(provider)
                    this.cache.addProviderGames({ provider, games })
                    game = this.cache.getProviderGame({ provider, uuid })
                    return game
                default:
                    throw error
            }
        }
    }

    async getGame({ provider, uuid } : { provider: string, uuid: string }) {
        const { id: gameId } = await this.getProviderGame({ provider, uuid })
        let game
        try {
            game = this.cache.getRMGGame(gameId)
            return game
        } catch (error) {
            switch (error.constructor) {
                case NotFound:
                    console.log(error.message)
                    game = await this.service.getRMGGame(gameId)
                    this.cache.addRMGGame(game)
                    return game
                default:
                    throw error
            }
        }
    }
}
