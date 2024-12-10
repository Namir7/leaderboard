import { TGame } from '../../games/types/game.type'

export type WinMessageRaw = {
    type: 'playerWin'
    data: {
        playerId: string
        game: TGame
        sessionId: string
        transactionId: string
        amount: number
        currency: string
    }
    timestamp: string
}

export type WinMessage = {
    playerId: string
    amount: number
    currency: string
    game: TGame
    timestamp: number
}
