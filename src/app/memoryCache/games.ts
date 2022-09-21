import assert from 'assert'
import { TProvidersGame, TRMGGame } from '../types/index.js'
import { NotFound } from '../errors/index.js'

export interface IGamesCache {
    addRMGGame: (game: TRMGGame) => void
    addProviderGames: ({ provider, games }: { provider: string, games: Array<TProvidersGame> }) => void
    getRMGGame: (id: string) => TRMGGame | void
    getProviderGame: ({ provider, uuid } : { provider: string, uuid: string }) => TProvidersGame | never
    removeProviderGames: (provider: string) => void
    removeRMGGames: () => void
}

export class GamesCache {
    private providerGamesMap: Map<string, Array<TProvidersGame>>
    private RMGGames: Array<TRMGGame>

    constructor() {
        this.providerGamesMap = new Map()
        this.RMGGames = []
    }

    addProviderGames({ provider, games }: { provider: string, games: Array<TProvidersGame> }) {
        this.providerGamesMap.set(provider, games)
    }

    addRMGGame(game: TRMGGame) {
        this.RMGGames.push(game)
    }

    getProviderGame({ provider, uuid } : { provider: string, uuid: string }) {
        assert(this.providerGamesMap.has(provider), new NotFound('provider not found'))
        const provideGames = this.providerGamesMap.get(provider)
        const game = provideGames.find(game => game.uuid === uuid)
        assert(game, new NotFound('providers game not found'))
        return game
    }

    getRMGGame(id: string) {
        const game = this.RMGGames.find(game => game.id === id)
        assert(game, new NotFound('rmg game not found'))
        return game
    }

    removeProviderGames(provider: string) {
        this.providerGamesMap.set(provider, [])
    }

    removeRMGGames() {
        this.RMGGames = []
    }
}
