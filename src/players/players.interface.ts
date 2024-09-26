import type { TRMGPlayer } from '../app/types.js'

export interface IPlayersClient {
    getPlayer: (id: string) => Promise<TRMGPlayer>
}
