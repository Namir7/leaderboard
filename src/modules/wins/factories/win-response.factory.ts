import { PlayersClient } from '../../players/players.client'
import { obfuscate } from '../../../utils/obfuscate.js'
import { WinEvent } from '../types/win-payload.type'
import { WinResponse } from '../types/win-reponse.type'

export type WinResponseFactory = (payload: WinEvent) => Promise<WinResponse>

export const winResponseFactory = (players: PlayersClient) => async (
    payload: WinEvent,
): Promise<WinResponse> => {
    const playerInfo = await players.getPlayer(payload.data.playerId)
    const playerName = obfuscate(playerInfo.nickname || playerInfo.email || playerInfo.phone)

    return {
        player: {
            name: playerName,
            avatarUrl: playerInfo.avatarUrl,
        },
        game: payload.data.game,
        win: {
            amount: payload.data.amount,
            currency: payload.data.currency,
            timestamp: payload.timestamp,
        },
    }
}
