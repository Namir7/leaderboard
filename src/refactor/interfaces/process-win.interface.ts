import { WinEvent } from '../types/win-payload.type'

type OrPromise<T> = T | Promise<T>

export interface ProcessWinEvent {
    process(payload: WinEvent): OrPromise<void>
}
