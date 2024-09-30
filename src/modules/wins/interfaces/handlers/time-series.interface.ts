export interface TimeSeries<Entry> {
    capacity: number
    retention: number

    set(timestamp: number, entry: Entry, currency: string): Promise<void>
    get(timestamp: number, currency: string): Promise<Entry>
    bucketsLength(currency: string): Promise<number>
    removeMany(upperTimestamp: number, currency: string): Promise<void>
    aggregateMax(map: (entry: Entry) => number, currency: string): Promise<number>
    max(map: (entry: Entry) => number, currency: string): Promise<Entry>
}
