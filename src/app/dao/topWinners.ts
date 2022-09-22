import fs from 'fs'
// import * as url from 'url'
// import path from 'path'
import { TWinnerReq } from '../types/index.js'
import * as Error from '../errors/index.js'

const storagePath = process.env.STORAGE_PATH ?? '/app/storage'
const pathWinnerMap = `${storagePath}/winnerMap.json`

// const dirname = url.fileURLToPath(new URL('.', import.meta.url))
// const pathWinnerMap = path.join(dirname, '../storage/winnerMap.json')

export interface IDaoTopWinners {
    init: () => Promise<Map<string, Array<TWinnerReq>>>
    getWinnersByCurrency: (currency: string) => Array<TWinnerReq>
    changeWinnersByCurrency: ({ currency, winners }: { currency: string, winners: Array<TWinnerReq> }) => Promise<void>
    updateMap: (data: Map<string, Array<TWinnerReq>>) => Promise<void>
}

export class DaoTopWinners implements IDaoTopWinners {
    private winnersMap: Map<string, Array<TWinnerReq>>

    async init() {
        try {
            const winnersData = fs.readFileSync(pathWinnerMap, 'utf8')
            this.winnersMap = new Map(Object.entries(JSON.parse(winnersData)))
        } catch (error) {
            this.winnersMap = new Map()
        }
        return this.winnersMap
    }

    getWinnersByCurrency(currency: string) {
        // assert(this.winnersMap.has(currency), new Error.NotFound('top winners by currency not found'))
        if (!this.winnersMap.has(currency)) this.winnersMap.set(currency, [])
        return this.winnersMap.get(currency)
    }

    async changeWinnersByCurrency({ currency, winners }: { currency: string, winners: Array<TWinnerReq> }) {
        this.winnersMap.set(currency, winners)
        await this.updateMap(this.winnersMap)
    }

    async updateMap(data: Map<string, TWinnerReq[]>) {
        try {
            fs.writeFileSync(pathWinnerMap, JSON.stringify(Object.fromEntries(data)), 'utf8')
            this.winnersMap = data
        } catch (error) {
            throw new Error.MethodNotAvailable('init Dao Top Winners', error)
        }
    }
}
