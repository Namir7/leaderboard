import { TProvidersGame, TRMGGame } from '../../../types/index.js'

export interface IGamesService {
    getProvidersGames: (name: string) => Promise<Array<TProvidersGame>>
    getRMGGame: (id: string) => Promise<TRMGGame>
}
