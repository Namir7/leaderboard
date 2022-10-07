import fs from 'fs'
import { TWinnerReq } from '../types/index.js'
import * as Error from '../errors/index.js'

const storagePath = process.env.STORAGE_PATH ?? '/app/storage'
const pathWinnerMap = `${storagePath}/winnerMap.json`

export interface ITopWinnersModel {
    // init: () => Promise<Map<string, Array<TWinnerReq>>>
    // getWinnersByCurrency: (currency: string) => Array<TWinnerReq>
    // changeWinnersByCurrency: ({ currency, winners }: { currency: string, winners: Array<TWinnerReq> }) => Promise<void>
    // updateMap: (data: Map<string, Array<TWinnerReq>>) => Promise<void>
    get: () => Map<string, Array<TWinnerReq>>
    update: (data: Map<string, Array<TWinnerReq>>) => void
}

export class TopWinnersModel implements ITopWinnersModel {
    // private winnersMap: Map<string, Array<TWinnerReq>>
    //
    // async init() {
    //     try {
    //         const winnersData = fs.readFileSync(pathWinnerMap, 'utf8')
    //         this.winnersMap = new Map(Object.entries(JSON.parse(winnersData)))
    //     } catch (error) {
    //         console.log(error)
    //         this.winnersMap = new Map()
    //     }
    //     return this.winnersMap
    // }
    //
    // getWinnersByCurrency(currency: string) {
    //     if (!this.winnersMap.has(currency)) this.winnersMap.set(currency, [])
    //     return this.winnersMap.get(currency)
    // }
    //
    // async changeWinnersByCurrency({ currency, winners }: { currency: string, winners: Array<TWinnerReq> }) {
    //     this.winnersMap.set(currency, winners)
    //     await this.updateMap(this.winnersMap)
    // }
    //
    // async updateMap(data: Map<string, TWinnerReq[]>) {
    //     try {
    //         fs.writeFileSync(pathWinnerMap, JSON.stringify(Object.fromEntries(data)), 'utf8')
    //         this.winnersMap = data
    //     } catch (error) {
    //         throw new Error.MethodNotAvailable('update Dao Top Winners', error)
    //     }
    // }

    get() {
        try {
            const winnersData = fs.readFileSync(pathWinnerMap, 'utf8')
            return new Map(Object.entries(JSON.parse(winnersData)))
        } catch (error) {
            console.log(error)
            return new Map()
        }
    }

    update(data: Map<string, TWinnerReq[]>) {
        try {
            fs.writeFileSync(pathWinnerMap, JSON.stringify(Object.fromEntries(data)), 'utf8')
        } catch (error) {
            throw new Error.MethodNotAvailable('update Dao Top Winners', error)
        }
    }
}
