export interface IWinnersWorker {
    onSendWinners: (handler: Function) => Promise<void>
}
