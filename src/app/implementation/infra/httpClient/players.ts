import assert from 'assert'
import { Axios } from 'axios'
import { IPlayersService } from '../../../interface/infra/httpClient/players.js'
import { BadRequest, ServiceNotAvailable } from '../../../errors/index.js'
import { TRMGPlayer } from '../../../types/index.js'

export class PlayersService implements IPlayersService {
    private axios: Axios

    constructor({ axios }: { axios: Axios }) {
        this.axios = axios
    }

    async getPlayer(id: string) {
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
}
