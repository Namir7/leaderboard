import { Axios } from 'axios'
import { Logger } from '../../../packages/logger/logger.js'
import { IGamesClient } from '../interfaces/games-client.interface.js'
import { TGame } from '../types/game.type.js'

type Container = {
    axios: Axios
    logger: Logger
}

export class GamesClient implements IGamesClient {
    private axios: Axios
    private logger: Logger

    constructor(container: Container) {
        this.axios = container.axios
        this.logger = container.logger
    }

    async getGame(id: string): Promise<TGame> {
        const { data, status } = await this.axios.get(`/games/${id}`)

        if (data) {
            return this.game(data)
        }

        throw new Error(
            `Error while fetch games: ${status}, ${JSON.stringify(data)}`,
        )
    }

    private game(raw: any): TGame {
        const { id, name, provider, imageUrl, type, isSlot } = raw

        return {
            id,
            name,
            provider,
            imageUrl,
            type,
            isSlot,
        }
    }
}
