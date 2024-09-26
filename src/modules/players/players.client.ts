import assert from 'assert'
import { Axios } from 'axios'
import { BadRequest, ServiceNotAvailable } from '../../common/errors.js'
import { Logger } from '../../packages/logger/logger.js'
import { memoize } from '../../utils/memoize.js'
import type { IPlayersClient } from './players.interface.js'
import { TRMGPlayer } from './types/player.type.js'

type Container = {
    axios: Axios
    logger: Logger
}

export class PlayersClient implements IPlayersClient {
    private axios: Axios
    private cache
    private logger: Logger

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
