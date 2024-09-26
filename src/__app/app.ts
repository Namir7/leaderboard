import type { INotificationsService } from '../notifications/notifications.interface.js'
import { ILastWinnersAggregate, LastWinnersAggregate } from './services/lastWinnersAggregate.js'
import type { IPlayersClient } from '../players/players.interface.js'
import { ITopWinsAggregate, TopWinsAggregate } from './services/topWinsAggregate.js'
import { FileRepository } from './file-repository.js'
import { ITopWinnersAggregate, TopWinnersAggregate } from './services/topWinnersAggregate.js'
import { TWinnerReq } from './win-request.js'
import { obfuscate } from '../utils/obfuscate.js'
import { HealthcheckService } from '../modules/healthcheck/healthcheck.service.js'

export class App {
    private topWinnersAggregate: ITopWinnersAggregate
    private lastWinnersAggregate: ILastWinnersAggregate
    private playersClient: IPlayersClient
    private notificationsService: INotificationsService
    logger
    private topWinsAggregate: ITopWinsAggregate
    private health: HealthcheckService

    constructor({
        playersClient,
        notificationsService,
        logger,
        config,
        health,
    }: {
        playersClient: IPlayersClient,
        notificationsService: INotificationsService,
        logger,
        config,
        health: HealthcheckService,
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

    async addWinnerByCurrency({ currency, winner }: {
        currency: string,
        winner: TWinnerReq
    }) {
        this.lastWinnersAggregate.add({ currency, item: winner })
        this.topWinnersAggregate.add({ currency, item: winner })
        this.topWinsAggregate.add({ currency, item: winner })
        const winnerInfo = await this.getWinnerInfo(winner)
        this.notificationsService.createNotification({ recipients: ['player', 'guest'], winner: winnerInfo })
    }

    async getWinnerInfo(winner: TWinnerReq) {
        const { playerId, amount, currency } = winner.data
        const { id: gameId, name: gameName, imageUrl, provider } = winner.data.game

        const playerInfo = await this.playersClient.getPlayer(playerId)

        const name = obfuscate(playerInfo.nickname) || obfuscate(playerInfo.email) || obfuscate(playerInfo.phone)

        const timestamp = new Date(winner.timestamp).getTime() || Number(winner.timestamp)
        // const timestamp = new Date(winner.timestamp).getTime()

        return {
            player: {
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
                amount,
                currency,
                timestamp,
            },
        }
    }

    async getLastWinnersByCurrency(currency: string) {
        const currentWinners = this.lastWinnersAggregate.getList(currency)
        const winners = await Promise.all(currentWinners.map(winner => this.getWinnerInfo(winner)))

        return winners
    }

    async getTopWinnersByCurrency(currency: string) {
        const topWinners = this.topWinnersAggregate.getList(currency)
        const winners = await Promise.all(topWinners.map(winner => this.getWinnerInfo(winner)))

        return winners
    }

    async getTopWins() {
        return this.topWinsAggregate.getAll()
    }

    async getHealth() {
        return this.health.getHealth()
    }
}
