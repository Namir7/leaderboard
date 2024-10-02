/** @deprecated */
import { WinsDBManager } from './winsDBManager.js'
import { WinsManager } from './winsManager.js'
import { connectDb } from './knexConnect.js'
import { DbConfig } from '../../config/includes/db.config.js'
import { MessageBrokerModule } from '../message-broker/message-broker.module.js'
// import { WinMessage } from '../wins/types/win-payload.type.js'
// import { Messages } from '../message-broker/enums/messages.enum.js'

/** @deprecated */
export type WinsManagerModule = {
    manager: WinsManager
}

type Deps = {
    consumeQueue: string
    dbConfig: DbConfig
    messageBroker: MessageBrokerModule
}

/** @deprecated */
export const winsManagerModule = ({ dbConfig }: Deps): WinsManagerModule => {
    const connection = connectDb(dbConfig)
    const storage = new WinsDBManager(connection)
    const manager = new WinsManager(storage)

    // messageBroker.broker.registerResolver<WinMessage>(
    //     consumeQueue,
    //     Messages.PLAYER_WIN,
    //     async (payload: WinMessage) => {
    //         await manager.saveNewRecord({
    //             currency: payload.data.currency,
    //             amount: payload.data.amount,
    //             playerId: payload.data.playerId,
    //         })
    //     },
    // )

    return { manager }
}
