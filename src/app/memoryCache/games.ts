// import assert from 'assert'
// import { TProvidersGame, TRMGGame } from '../types/index.js'
// import { NotFound } from '../errors/index.js'
//
// export interface IGamesCache {
//     addRMGGame: (game: TRMGGame) => void
//     addProviderGames: ({ provider, games }: { provider: string, games: Array<TProvidersGame> }) => void
//     getRMGGame: (id: string) => TRMGGame | void
//     getProviderGame: ({ provider, uuid } : { provider: string, uuid: string }) => TProvidersGame | never
//     removeProviderGames: (provider: string) => void
//     removeRMGGames: () => void
//
//     has(provider: string, id: string): boolean
//     add(provider: string, id: string, game: TRMGGame): void
//     get(provider: string, id: string): TRMGGame
// }
//
// export class GamesCache implements IGamesCache {
//     private providerGamesMap: Map<string, Array<TProvidersGame>>
//     private RMGGames: Array<TRMGGame>
//     private map: Map<string, Map<string, TRMGGame>>
//
//     constructor() {
//         this.providerGamesMap = new Map()
//         this.RMGGames = []
//     }
//
//     addProviderGames({ provider, games }: { provider: string, games: Array<TProvidersGame> }) {
//         this.providerGamesMap.set(provider, games)
//     }
//
//     addRMGGame(game: TRMGGame) {
//         this.RMGGames.push(game)
//     }
//
//     getProviderGame({ provider, uuid } : { provider: string, uuid: string }) {
//         assert(this.providerGamesMap.has(provider), new NotFound('provider not found'))
//         const provideGames = this.providerGamesMap.get(provider)
//         const game = provideGames.find(game => game.uuid === uuid)
//         assert(game, new NotFound('providers game not found'))
//         return game
//     }
//
//     getRMGGame(id: string) {
//         const game = this.RMGGames.find(game => game.id === id)
//         assert(game, new NotFound('rmg game not found'))
//         return game
//     }
//
//     removeProviderGames(provider: string) {
//         this.providerGamesMap.set(provider, [])
//     }
//
//     removeRMGGames() {
//         this.RMGGames = []
//     }
//
//     has(provider: string, id: string): boolean {
//         if (!this.map.has(provider)) {
//             this.map.set(provider, new Map())
//         }
//         return this.map.get(provider).has(id)
//     }
//
//     get(provider: string, id: string): TRMGGame {
//         return this.map.get(provider).get(id)
//     }
//
//     add(provider: string, id: string, game: TRMGGame): void {
//         if (!this.map.has(provider)) {
//             this.map.set(provider, new Map())
//         }
//         this.map.get(provider).set(id, game)
//     }
// }
