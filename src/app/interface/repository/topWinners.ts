import { ITopWinnersAggregate } from '../aggredates/topWinnersAggregate.js'

export interface ITopWinnersRepository {
    read: () => ITopWinnersAggregate
    save: (ITopWinnersAggregate) => void
}
