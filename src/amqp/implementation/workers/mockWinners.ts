import { TWinnerReq } from '../../../app/types/index.js'
import { IWinnersWorker } from '../../interface/winnersWorker.js'

const generateWinners = (): TWinnerReq => ({
    provider: 'reelmotiongames',
    gameId: '3ca05c8d-c39b-47f1-8f08-cb6dd5c6f450',
    playerId: '088eafdf-d002-4af5-8fd8-ff253b0b1424',
    amount: Math.floor(Math.random() * 500),
    currency: 'RUB',
    sessionId: '',
    transactionId: '',
    timestamp: new Date(),
})

export class MockWinnersWorker implements IWinnersWorker {
    async onSendWinners(handler: Function) {
        setInterval(() => {
            handler(generateWinners())
        }, Math.floor(3000))
    }
}
