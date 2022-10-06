import { IPlayersService } from '../service/players.js'
import { TRMGPlayer } from '../types/index.js'
import { memoize } from '../memoryCache/index.js'

export interface IPlayersController {
    getPlayer: (playerId: string) => Promise<TRMGPlayer>
}

export class PlayersController implements IPlayersController {
    cache
    private service: IPlayersService

    constructor({ service } : { service: IPlayersService }) {
        this.service = service
        this.cache = memoize<string, TRMGPlayer>(this.service.getPlayer)
    }

    async getPlayer(playerId: string) {
        return this.cache(playerId)
    }
}
