import assert from 'assert'
import { Axios } from 'axios'
import { BadRequest, ServiceNotAvailable } from '../../../errors/index.js'
import { IGamesClient } from '../../../interface/infra/httpClient/games.js'
import { TProvidersGames, TRMGGame } from '../../../types/index.js'
import { memoize } from '../../../common/index.js'

export class GamesClient implements IGamesClient {
    private axios: Axios
    private cache

    constructor({ axios }: { axios: Axios }) {
        this.axios = axios
        this.cache = memoize<TRMGGame>(this.memoizeGetGame.bind(this))
    }

    private async fetchProvidersGame(name: string) {
        try {
            const { data } : { data: TProvidersGames } = await this.axios.get(`/provider/${name}/games`)
            assert(data.total !== 0, new BadRequest('provider is not available!'))
            return data.games.map(({ id, uuid }) => ({ id, uuid }))
        } catch (error) {
            if (!error.response) {
                throw new ServiceNotAvailable('games')
            }
            switch (error.response?.status) {
                case 400:
                case 404:
                    throw new BadRequest(error?.response?.data?.message)
                default:
                    throw new ServiceNotAvailable('games')
            }
        }
    }

    private async fetchRMGGame(id: string) {
        try {
            const { data } : { data: TRMGGame } = await this.axios.get(`/games/${id}`)
            assert(data, new BadRequest('id is not available!'))
            return {
                id: data.id,
                name: data.name,
                provider: data.provider,
                imageUrl: data.imageUrl,
            }
        } catch (error) {
            switch (error.response?.status) {
                case 400:
                case 404:
                    throw new BadRequest(error?.response?.data?.message)
                default:
                    throw new ServiceNotAvailable('games')
            }
        }
    }

    private async memoizeGetGame(code: string) {
        const [provider, uuid] = code.split(':')
        const games = await this.fetchProvidersGame(provider)
        const { id: gameId } = games.find(game => game.uuid === uuid)
        const game = await this.fetchRMGGame(gameId)
        return game
    }

    async getGame({ provider, uuid } : { provider: string, uuid: string }) {
        return this.cache(`${provider}:${uuid}`)
    }
}
