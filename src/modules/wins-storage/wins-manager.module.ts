/** @deprecated */
import { WinsDBManager } from './winsDBManager.js'
import { WinsManager } from './winsManager.js'
import { connectDb } from './knexConnect.js'
import { DbConfig } from '../../config/includes/db.config.js'

/** @deprecated */
export type WinsManagerModule = {
    manager: WinsManager
}

type Deps = {
    dbConfig: DbConfig
}

/** @deprecated */
export const winsManagerModule = ({ dbConfig }: Deps): WinsManagerModule => {
    const connection = connectDb(dbConfig)
    const storage = new WinsDBManager(connection)
    const manager = new WinsManager(storage)

    return { manager }
}
