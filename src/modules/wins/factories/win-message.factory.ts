import { WinMessage, WinMessageRaw } from '../types/win-payload.type.js'

export const winMessage = (raw: WinMessageRaw): WinMessage => ({
    playerId: raw.data.playerId,
    amount: raw.data.amount,
    currency: raw.data.currency,
    game: raw.data.game,
    timestamp: new Date(raw.timestamp).valueOf(),
})
