import type { TWinnerReq } from '../../../app/types/index.js'
import type { IWinnersWorker } from '../../interface/winnersWorker.js'
import { TOnSendWinnersCallback } from '../../../app/types/index.js'

const generateWinners = (): TWinnerReq => ({
    provider: 'reelmotiongames',
    gameId: '3ca05c8d-c39b-47f1-8f08-cb6dd5c6f450',
    playerId: '088eafdf-d002-4af5-8fd8-ff253b0b1424',
    amount: Math.floor(Math.random() * 500),
    currency: 'RUB',
    sessionId: '',
    transactionId: '',
    timestamp: (new Date()).getTime(),
})

export class MockWinnersWorker implements IWinnersWorker {
    async onSendWinners(handler: TOnSendWinnersCallback) {
        setInterval(() => {
            handler(generateWinners())
        }, Math.floor(3000))
    }
}
