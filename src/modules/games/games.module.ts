import { QueuesConfig } from '../../config/includes/queues.config.js'
import { LoggerModule } from '../../packages/logger/logger.module.js'
import { NotificationsModule } from '../notifications/notifications.module.js'
import { PlayersModule } from '../players/players.module.js'
import { WinsManagerModule } from '../wins-storage/wins-manager.module.js'
import { WinsModule } from '../wins/wins.module.js'
import { GamesConsumer } from './games.consumer.js'

export type GamesModule = {
    consumer: GamesConsumer
}

type Deps = {
    logger: LoggerModule
    queues: QueuesConfig
    notifications: NotificationsModule
    players: PlayersModule
    wins: WinsModule
    winsManager: WinsManagerModule
}

export const gamesModule = ({
    winsManager,
    logger,
    notifications,
    queues,
    wins,
    players,
}: Deps): GamesModule => {
    const consumer = new GamesConsumer({
        funout: queues.winsFunout,
        queue: queues.wins,
        logger: logger.instance,
        topWins: wins.topWins,
        lastWins: wins.lastWins,
        topActualWins: wins.topActualWins,
        notifications: notifications.service,
        winsManager: winsManager.manager,
        playersClient: players.client,
    })

    return { consumer }
}
