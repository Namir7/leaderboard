import { TRMGPlayer } from '../../types/index.js'

export interface IPlayersController {
    getPlayer: (playerId: string) => Promise<TRMGPlayer>
}
