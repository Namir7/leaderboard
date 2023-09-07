import {obfuscate} from './common/index.js'
import type {ILastWinnersAggregate} from './interface/lastWinnersAggregate.js'
import type {ITopWinnersAggregate} from './interface/topWinnersAggregate.js'
import type {INotificationsService} from './interface/notifications.js'
import type {TWinnerReq} from './types/index.js'
import {LastWinnersAggregate} from './implementation/aggregates/lastWinnersAggregate.js'
import type {IPlayersClient} from './interface/players.js'
import {TopWinsAggregate} from './implementation/aggregates/topWinsAggregate.js'
import type {ITopWinsAggregate} from './interface/topWinsAggregate.js'
import {FileRepository} from './implementation/infra/repository/file.js'
import {TopWinnersAggregate} from './implementation/aggregates/topWinnersAggregate.js'
import type {Healthchecker} from './implementation/healthcheck/Healthchecker.js'

export class App {
    private topWinnersAggregate: ITopWinnersAggregate
    private lastWinnersAggregate: ILastWinnersAggregate
    private playersClient: IPlayersClient
    private notificationsService: INotificationsService
    logger
    private topWinsAggregate: ITopWinsAggregate
    private health: Healthchecker

    constructor({
        playersClient,
        notificationsService,
        logger,
        config,
        health
    }: {
        playersClient: IPlayersClient,
        notificationsService: INotificationsService,
        logger,
        config,
        health: Healthchecker,
    }) {
        this.topWinnersAggregate = new TopWinnersAggregate({
            winnersConfig: config.winnersConfig,
            repository: new FileRepository({
                storagePath: config.storagePath,
                fileName: 'winnerMap.json',
            }),
        })
        this.topWinnersAggregate.fromJSON()

        this.topWinsAggregate = new TopWinsAggregate({
            repository: new FileRepository({
                storagePath: config.storagePath,
                fileName: 'winsMap_v2.json',
            }),
            logger,
        })
        this.topWinsAggregate.fromJSON()

        this.lastWinnersAggregate = new LastWinnersAggregate()
        this.playersClient = playersClient
        this.notificationsService = notificationsService
        this.logger = logger
        this.health = health
    }

    async addWinnerByCurrency({currency, winner}: {
        currency: string,
        winner: TWinnerReq
    }) {
        this.lastWinnersAggregate.add({currency, item: winner})
        this.topWinnersAggregate.add({currency, item: winner})
        this.topWinsAggregate.add({currency, item: winner})
        const winnerInfo = await this.getWinnerInfo(winner)
        this.notificationsService.createNotification({recipients: ['player', 'guest'], winner: winnerInfo})
    }

    async getWinnerInfo(winner: TWinnerReq) {
        const {playerId, amount, currency, sessionId, transactionId} = winner.data
        const {id: gameId, name: gameName, imageUrl, provider} = winner.data.game

        const playerInfo = await this.playersClient.getPlayer(playerId)
        const name = obfuscate(playerInfo.nickname) || obfuscate(playerInfo.email) || obfuscate(playerInfo.phone)
        const timestamp = new Date(winner.timestamp).getTime()
        return {
            player: {
                // id: playerId,
                name,
                avatarUrl: playerInfo.avatarUrl,
            },
            game: {
                id: gameId,
                name: gameName,
                imageUrl,
                provider,
            },
            win: {
                amount: amount,
                currency: currency,
                // sessionId: sessionId,
                // transactionId: transactionId,
                timestamp,
            },
        }
    }

    async getLastWinnersByCurrency(currency: string) {
        const currentWinners = this.lastWinnersAggregate.getList(currency)
        return await Promise.all(currentWinners.map(winner => this.getWinnerInfo(winner)))
    }

    async getTopWinnersByCurrency(currency: string) {
        const topWinners = this.topWinnersAggregate.getList(currency)
        return await Promise.all(topWinners.map(winner => this.getWinnerInfo(winner)))
    }

    async getTopWins() {
        return this.topWinsAggregate.getAll()
    }

    async getHealth() {
        return this.health.getHealth()
    }
}
