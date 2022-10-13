import { TRMGPlayer } from '../../../types/index.js'

export interface IPlayersService {
    getPlayer: (id: string) => Promise<TRMGPlayer>
}
