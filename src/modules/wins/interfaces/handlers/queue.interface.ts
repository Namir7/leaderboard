/* FIFO queue with fixed size (capasity) */
export interface Queue<Entry> {
    capacity: number

    push(entry: Entry, currency: string): Promise<void>
    pop(currency: string): Promise<void>
    getAll(currency: string): Promise<Entry[]>
    length(currency: string): Promise<number>
}
