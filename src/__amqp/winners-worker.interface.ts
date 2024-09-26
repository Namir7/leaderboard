import { WinEvent } from '../modules/wins/types/win-payload.type'

export interface IWinnersWorker {
    onSendWinners(handler: (winner: WinEvent) => Promise<void>): Promise<void>
}
