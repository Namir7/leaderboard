import { ICountersRepository } from '../../interface/topWinners.js'
import type { ITopWinnersAggregate } from '../../interface/topWinnersAggregate.js'
import { TWinnerReq } from '../../types/index.js'
// import { TopWinners } from '../entities/topWinners.js'

type AddParams = {
    currency: string
    item: TWinnerReq
}

// Capacity = int8
// Length = int8
// Duplicate_users = bool

export class TopWinnersAggregate implements ITopWinnersAggregate {
    maxLength: number
    // winnersMap: Map<string, TopWinners>
    private repository: ICountersRepository

    constructor({ winnersConfig, repository }) {
        this.repository = repository
        this.maxLength = winnersConfig.countTopWinners
        // this.winnersMap = new Map()
    }

    add({ currency, item }: AddParams): void {
        //
    }

    fromJSON(): void {}

    getList(): Array<TWinnerReq> {
        return []
    }

    toJSON(): string {
        return ''
    }
}
