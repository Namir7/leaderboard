/* eslint-disable max-classes-per-file */
import fs from 'fs'

class MethodNotAvailable extends Error {
    constructor(method = '', error = '') {
        super(`Method ${method} not available, error: ${error}`)
    }
}

export interface ICountersRepository {
    read(): string
    save(json: string): void
}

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
            throw new MethodNotAvailable('update Dao Top Winners', error)
        }
    }
}
