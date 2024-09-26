type Strategies = 'by_currency' | 'by_country'
type Currencies = 'RUB' | 'EUR'
type Entry = unknown

export type MemoryStorageScema = {
    strategies: Record<Strategies, Record<Currencies, Entry>>
}

// {
//     strategies: {
//         by_currency: ,
//     }
// }
