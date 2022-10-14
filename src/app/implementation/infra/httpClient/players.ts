import assert from 'assert'
import { Axios } from 'axios'
import { IPlayersClient } from '../../../interface/infra/httpClient/players.js'
import { BadRequest, ServiceNotAvailable } from '../../../errors/index.js'
import { TRMGPlayer } from '../../../types/index.js'
import { memoize } from '../../../common/index.js'

export class PlayersClient implements IPlayersClient {
    private axios: Axios
    private cache

    constructor({ axios }: { axios: Axios }) {
        this.axios = axios
        this.cache = memoize<TRMGPlayer>(this.fetchPlayer.bind(this))
    }

    private async fetchPlayer(id: string) {
        try {
            const { data }: { data: TRMGPlayer } = await this.axios.get(`/players/${id}`)
            assert(data, new BadRequest('id is not available!'))
            return {
                id,
                nickname: data.nickname,
                phone: data.phone,
                email: data.email,
                avatarUrl: data.avatarUrl,
            }
        } catch (error) {
            console.log(error)
            switch (error.response?.status) {
                case 400:
                case 404:
                    throw new BadRequest(error?.response?.data?.message)
                default:
                    throw new ServiceNotAvailable('players')
            }
        }
    }

    async getPlayer(id: string) {
        return this.cache(id)
    }
}
