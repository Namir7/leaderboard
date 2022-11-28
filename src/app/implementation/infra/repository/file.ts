import fs from 'fs'
import * as Error from '../../../errors/index.js'
import type { ICountersRepository } from '../../../interface/topWinners.js'

export class FileRepository implements ICountersRepository {
    private readonly filePath: string

    constructor({ storagePath, fileName }) {
        this.filePath = `${storagePath}/${fileName}`
    }

    read() {
        try {
            return fs.readFileSync(this.filePath, 'utf8')
        } catch (error) {
            return '{}'
        }
    }

    save(json) {
        try {
            fs.writeFileSync(this.filePath, json, 'utf8')
        } catch (error) {
            throw new Error.MethodNotAvailable('update Dao Top Winners', error)
        }
    }
}
