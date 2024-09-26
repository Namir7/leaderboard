import { TRMGPlayer } from './types/player.type'

export interface IPlayersClient {
    getPlayer: (id: string) => Promise<TRMGPlayer>
}
