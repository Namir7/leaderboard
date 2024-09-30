/* DEPRICATED */

export interface IWinsManager {
  saveNewRecord(data: { currency: string, amount: number, playerId: string }) : Promise<any>
}

export class WinsManager implements IWinsManager {
    storage
    accumulationInterval = 1000 * 60 * 60

    constructor(winsStorage) {
        this.storage = winsStorage
    }

    saveNewRecord({ currency, amount, playerId: userId }): Promise<any> {
        const timeInterval = this.calculateTimestamp()
        return this.storage.saveRecord({ currency, amount, userId, hourlyTimestamp: timeInterval })
    }

    private calculateTimestamp = () : number => Math.floor((new Date()).getTime() / this.accumulationInterval)
}
