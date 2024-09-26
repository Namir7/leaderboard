export interface SortedList<Entry> {
    capacity: number

    add(score: number, entry: Entry, currency: string): Promise<void>
    length(currency: string): Promise<number>
    lastItem(currency: string): Promise<Entry>
    getAll(currency: string): Promise<Entry[]>
    trim(start: number, end: number, currency: string): Promise<void>
}
