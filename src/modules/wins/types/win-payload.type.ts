export type WinPayloadData = {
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

export type WinMessage = {
    type: 'playerWin'
    data: WinPayloadData
    timestamp: number
}
