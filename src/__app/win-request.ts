export type TWinnerReq = {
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
