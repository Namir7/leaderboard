import assert from 'assert'
import { Axios } from 'axios'
import { BadRequest, ServiceNotAvailable } from '../errors/index.js'
import { TProvidersGame, TProvidersGames, TRMGGame } from '../types/index.js'

export interface IGamesService {
    getProvidersGames: (name: string) => Promise<Array<TProvidersGame>>
    getRMGGame: (id: string) => Promise<TRMGGame>
}

export class GamesService implements IGamesService {
    private axios: Axios

    constructor({ axios }: { axios: Axios }) {
        this.axios = axios
    }

    async getProvidersGames(name: string) {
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

    async getRMGGame(id: string) {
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
}
