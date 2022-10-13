import fs from 'fs'
import { TopWinnersAggregate } from '../aggregates/topWinnersAggregate.js'
import * as Error from '../../errors/index.js'
import { ITopWinnersAggregate } from '../../interface/aggredates/topWinnersAggregate.js'

const storagePath = process.env.STORAGE_PATH ?? '/app/storage'
const pathWinnerMap = `${storagePath}/winnerMap.json`

export class TopWinnersRepository {
    static get() {
        try {
            const json = fs.readFileSync(pathWinnerMap, 'utf8')
            return TopWinnersAggregate.fromJSON(json)
        } catch (error) {
            return TopWinnersAggregate.fromJSON('{}')
        }
    }

    static save(aggregate: ITopWinnersAggregate) {
        try {
            const json = aggregate.toJSON()
            fs.writeFileSync(pathWinnerMap, json, 'utf8')
        } catch (error) {
            throw new Error.MethodNotAvailable('update Dao Top Winners', error)
        }
    }
}
