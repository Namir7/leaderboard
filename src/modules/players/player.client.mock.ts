import { IPlayersClient } from './players.interface'
import { TPlayer } from './types/player.type'

const mockData = {
    email: 'example@mail.com',
    avatarUrl: 'https://example.com',
    nickname: 'exmaple_nickname',
    phone: '+79999999999',
}

export class PlayersClientMock implements IPlayersClient {
    private mock: Omit<TPlayer, 'id'> = mockData

    async getPlayer(id: string) {
        return { ...this.mock, id }
    }
}
