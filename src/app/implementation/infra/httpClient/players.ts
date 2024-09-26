import assert from 'assert'
import { Axios } from 'axios'
import type { IPlayersClient } from '../../../interface/players.js'
import { BadRequest, ServiceNotAvailable } from '../../../errors/index.js'
import type { TRMGPlayer } from '../../../types/index.js'
import { memoize } from '../../../common/index.js'
import { ILogger } from '../../../interface/ILogger.js'

type Container = {
    axios: Axios
    logger: ILogger
}

export class PlayersClient implements IPlayersClient {
    private axios: Axios
    private cache
    private logger: ILogger

    constructor({ axios, logger }: Container) {
        this.axios = axios
        this.cache = memoize<TRMGPlayer>(this.fetchPlayer.bind(this))
        this.logger = logger
    }

    private async fetchPlayer(id: string) {
        try {
            // const { data }: { data: TRMGPlayer } = {
            //     data: {
            //         email: 'example@mail.com',
            //         avatarUrl: 'https://example.com',
            //         id,
            //         nickname: 'exmaple_nickname',
            //         phone: '+79999999999',
            //     },
            // }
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
            this.logger.error(error)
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
