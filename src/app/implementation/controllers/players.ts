import { IPlayersService } from '../../interface/infra/httpClient/players.js'
import { IPlayersController } from '../../interface/controllers/players.js'
import { TRMGPlayer } from '../../types/index.js'
import { memoize } from '../../common/index.js'

export class PlayersController implements IPlayersController {
    cache
    private service: IPlayersService

    constructor({ service } : { service: IPlayersService }) {
        this.service = service
        this.cache = memoize<TRMGPlayer>(this.service.getPlayer.bind(this.service))
    }

    async getPlayer(playerId: string) {
        return this.cache(playerId)
    }
}
