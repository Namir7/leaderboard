export interface ICountersRepository {
    read(): string
    save(json: string): void
}
