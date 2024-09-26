import { WinEvent } from '../wins/types/win-payload.type'

export interface IWinnersWorker {
    onSendWinners(handler: (winner: WinEvent) => Promise<void>): Promise<void>
}
