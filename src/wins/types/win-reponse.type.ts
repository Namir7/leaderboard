export type WinResponse = {
    player: {
        name: string
        avatarUrl: string
    }
    game: {
        id: string
        name: string
        imageUrl: string
        provider: string
    }
    win: {
        amount: number
        currency: string
        timestamp: number
    }
}
