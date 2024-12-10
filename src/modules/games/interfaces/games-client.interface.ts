import { TGame } from '../types/game.type'

export interface IGamesClient {
    getGame(id: string): Promise<TGame>
}
