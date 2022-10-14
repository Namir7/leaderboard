import { TRMGPlayer } from '../../../types/index.js'

export interface IPlayersClient {
    getPlayer: (id: string) => Promise<TRMGPlayer>
}
