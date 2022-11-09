import { ITopWinnersAggregate } from './topWinnersAggregate.js'

export interface ITopWinnersRepository {
    read: () => ITopWinnersAggregate
    save: (ITopWinnersAggregate) => void
}
