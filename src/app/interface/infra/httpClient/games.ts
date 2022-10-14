import { TRMGGame } from '../../../types/index.js'

export interface IGamesClient {
   getGame: ({ provider, uuid } : { provider: string, uuid: string }) => Promise<TRMGGame>
}
