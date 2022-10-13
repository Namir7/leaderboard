import { TRMGGame } from '../../types/index.js'

export interface IGamesController {
    getGame: ({ provider, uuid } : { provider: string, uuid: string }) => Promise<TRMGGame>
}
