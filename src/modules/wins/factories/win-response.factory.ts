import { obfuscate } from '../../../utils/obfuscate.js'
import { IPlayersClient } from '../../players/players.interface'
import { WinMessage } from '../types/win-payload.type'
import { WinResponse } from '../types/win-reponse.type'

export type WinResponseFactory = (payload: WinMessage) => Promise<WinResponse>

export const winResponseFactory = (players: IPlayersClient) => async (
    payload: WinMessage,
): Promise<WinResponse> => {
    const playerInfo = await players.getPlayer(payload.playerId)
    const playerName = obfuscate(playerInfo.nickname || playerInfo.email || playerInfo.phone)

    return {
        player: {
            name: playerName,
            avatarUrl: playerInfo.avatarUrl,
        },
        game: payload.game,
        win: {
            amount: payload.amount,
            currency: payload.currency,
            timestamp: payload.timestamp,
        },
    }
}
