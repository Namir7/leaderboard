import { TOnSendWinnersCallback } from '../../app/types/index.js'

export interface IWinnersWorker {
    onSendWinners(handler: TOnSendWinnersCallback): Promise<void>
}
