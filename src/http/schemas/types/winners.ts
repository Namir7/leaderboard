import { Type } from '@sinclair/typebox'

export const Winner = Type.Object({
    player: Type.Object({
        // id: Type.String({ type: 'uuid' }),
        name: Type.String(),
        avatarUrl: Type.String(),
    }),
    game: Type.Object({
        id: Type.String(),
        name: Type.String(),
        imageUrl: Type.String(),
        provider: Type.String(),
    }),
    win: Type.Object({
        amount: Type.Number(),
        currency: Type.String(),
        // sessionId: Type.String(),
        // transactionId: Type.String(),
        timestamp: Type.Number(),
    }),
})

export const Winners = Type.Array(Winner)
