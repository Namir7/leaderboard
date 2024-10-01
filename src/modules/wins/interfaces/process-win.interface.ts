import { WinMessage } from '../types/win-payload.type'

type OrPromise<T> = T | Promise<T>

export interface ProcessWinEvent {
    process(payload: WinMessage): OrPromise<void>
}
