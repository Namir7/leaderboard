import { Channel, ConsumeMessage } from 'amqplib'
import { Logger } from '../../packages/logger/logger.js'
import { TopWinsService } from '../wins/services/top-wins.service.js'
import { LastWinsService } from '../wins/services/last-wins.service.js'
import { TopActualWinsService } from '../wins/services/top-actual-wins.service.js'
import { WinEvent } from '../wins/types/win-payload.type.js'
import { NotificationsService } from '../notifications/notifications.service.js'
import { WinsManager } from '../wins-storage/winsManager.js'
import { GamesMessage } from './enums/games-messages.enum.js'
import { IPlayersClient } from '../players/players.interface.js'
import { winResponseFactory, WinResponseFactory } from '../wins/factories/win-response.factory.js'

interface Consumer {
    listen(): Promise<void>
}

type Container = {
    queue: string
    funout: string
    logger: Logger

    topWins: TopWinsService
    lastWins: LastWinsService
    topActualWins: TopActualWinsService

    notifications: NotificationsService
    playersClient: IPlayersClient
    /** @deprecated */
    winsManager: WinsManager
}

export class GamesConsumer implements Consumer {
    private queue: string
    private funout: string
    private channel: Channel
    private logger: Logger

    private topWins: TopWinsService
    private lastWins: LastWinsService
    private topActualWins: TopActualWinsService
    private notifications: NotificationsService
    private winResponse: WinResponseFactory

    /** @deprecated */
    private winsManager: WinsManager

    constructor(container: Container) {
        this.queue = container.queue
        this.funout = container.funout
        this.logger = container.logger

        this.topWins = container.topWins
        this.lastWins = container.lastWins
        this.topActualWins = container.topActualWins

        this.notifications = container.notifications
        this.winResponse = winResponseFactory(container.playersClient)

        this.winsManager = container.winsManager
    }

    async bindChannel(channel: Channel) {
        try {
            await channel.assertQueue(this.queue, { durable: true })
            await channel.bindQueue(this.queue, this.funout, '')

            this.channel = channel
        } catch (error) {
            this.logger.error(`Error while init channel: ${JSON.stringify(error)}`)
        }
    }

    async listen() {
        try {
            await this.channel.consume(this.queue, this.handleMessage.bind(this), { noAck: true })
        } catch (err: any) {
            this.logger.error(`Error while listen queue: ${JSON.stringify(err)}`)
        }
    }

    private async handleMessage(msg: ConsumeMessage) {
        // TODO: move to decorators by domains
        const payload: WinEvent = JSON.parse(msg.content.toString())

        if (payload.type !== GamesMessage.PLAYER_WIN) {
            return
        }

        await this.topWins.process(payload)
        await this.lastWins.process(payload)
        await this.topActualWins.process(payload)
        await this.winsManager.saveNewRecord({
            currency: payload.data.currency,
            amount: payload.data.amount,
            playerId: payload.data.playerId,
        })

        const winner = await this.winResponse(payload)

        await this.notifications.createNotification({
            recipients: ['player', 'guest'],
            winner,
        })
    }
}
