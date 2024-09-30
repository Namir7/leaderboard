import { TPlayer } from './types/player.type'

export interface IPlayersClient {
    getPlayer: (id: string) => Promise<TPlayer>
}
