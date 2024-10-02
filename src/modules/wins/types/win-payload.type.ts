export type WinMessageRaw = {
    type: 'playerWin'
    data: {
        playerId: string
        game: {
            id: string
            name: string
            provider: string
            imageUrl: string
            type: string
            isSlot: boolean
        }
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
    game: {
        id: string
        name: string
        provider: string
        imageUrl: string
        type: string
        isSlot: boolean
    }
    timestamp: number
}
