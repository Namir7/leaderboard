import { NotFound } from '../errors/index.js'
import { IPlayersCache } from '../memoryCache/players.js'
import { IPlayersService } from '../service/players.js'
import { TRMGPlayer } from '../types/index.js'

export interface IPlayersController {
    getPlayer: (playerId: string) => Promise<TRMGPlayer>
}

export class PlayersController implements IPlayersController {
    private cache: IPlayersCache
    private service: IPlayersService

    constructor({ cache, service } : { cache: IPlayersCache, service: IPlayersService }) {
        this.cache = cache
        this.service = service
    }

    async getPlayer(playerId: string) {
        let player
        try {
            player = this.cache.getRMGPlayer(playerId)
            return player
        } catch (error) {
            switch (error.constructor) {
                case NotFound:
                    console.log(error.message)
                    player = await this.service.getPlayer(playerId)
                    this.cache.addRMGPlayer(player)
                    return player
                default:
                    throw error
            }
        }
    }
}
