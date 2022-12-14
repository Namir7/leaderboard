import { Static, Type } from '@sinclair/typebox'

export type TWinnerReq = {
    provider: string,
    gameId: string
    playerId: string
    amount: number,
    currency: string
    sessionId: string
    transactionId: string
    timestamp: number
}

export type TWinnerLocal = {
    provider: string,
    gameId: string
    playerId: string
    amount: number,
    currency: string
    sessionId: string
    transactionId: string
    timestamp: number
}

export type TPlayer = {
    id: string
    avatarUrl: string
    name: string
}

export type TGame = {
    id: string,
    name: string
    imageUrl: string
    provider: string,
}

export type TWin = {
    amount: number
    currency: string
    sessionId: string
    transactionId: string
    timestamp: number
}

export type TWinnerRes = {
    player: TPlayer
    game: TGame
    win: TWin
}

export type TProvidersGame = {
    id: string
    uuid: string
}

export type TProvidersGames = {
    games: Array<TProvidersGame>
    total: number
}

export type TRMGGame = {
    id: string
    name: string
    provider: string
    imageUrl: string
}

export type TRMGPlayer = {
    id: string
    nickname: string
    email: string
    phone: string
    avatarUrl: string
}

export const TopWin = Type.Object({
    amount: Type.Number(),
    timestamp: Type.Union([Type.Date(), Type.String(), Type.Number()]),
})
export type TTopWin = Static<typeof TopWin>

export type TOnSendWinnersCallback = (winner: TWinnerReq) => Promise<void>

export type TWinnersConfig = {
    RUB: { amount: number},
    time: number,
    countTopWinners: number,
    countCurrentWinners: number
    queue: string

}
