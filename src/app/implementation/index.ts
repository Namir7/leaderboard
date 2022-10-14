import { obfuscare } from '../common/index.js'
import { ILastWinnersAggregate } from '../interface/aggredates/lastWinnersAggregate.js'
import { ITopWinnersAggregate } from '../interface/aggredates/topWinnersAggregate.js'
import { INotificationsService } from '../interface/infra/amqpClient/notifications.js'
import { TWinnerReq } from '../types/index.js'
import { ITopWinnersRepository } from '../interface/repository/topWinners.js'
import { IApp } from '../interface/index.js'
import { LastWinnersAggregate } from './aggregates/lastWinnersAggregate.js'
import { IPlayersClient } from '../interface/infra/httpClient/players.js'
import { IGamesClient } from '../interface/infra/httpClient/games.js'

export class App implements IApp {
    private topWinnersAggregate: ITopWinnersAggregate
    private lastWinnersAggregate: ILastWinnersAggregate
    private playersClient: IPlayersClient
    private gamesClient: IGamesClient
    private notificationsService: INotificationsService
    private topWinnersRepository: ITopWinnersRepository
    logger
    constructor({
        topWinnersRepository,
        playersClient,
        gamesClient,
        notificationsService,
        logger,
    } : {
        topWinnersRepository: ITopWinnersRepository
        playersClient: IPlayersClient,
        gamesClient: IGamesClient,
        notificationsService: INotificationsService,
        logger
    }) {
        this.topWinnersRepository = topWinnersRepository
        this.topWinnersAggregate = this.topWinnersRepository.read()
        this.lastWinnersAggregate = new LastWinnersAggregate()
        this.playersClient = playersClient
        this.gamesClient = gamesClient
        this.notificationsService = notificationsService
        this.logger = logger
    }

    async addWinnerByCurrency({ currency, winner }: { currency: string, winner: TWinnerReq }) {
        this.lastWinnersAggregate.add({ currency, item: winner })
        if (this.topWinnersAggregate.add({ currency, item: winner })) {
            this.topWinnersRepository.save(this.topWinnersAggregate)
        }
        const winnerInfo = await this.getWinnerInfo(winner)
        this.notificationsService.createNotification({ recipients: ['player', 'guest'], winner: winnerInfo })
    }

    async getWinnerInfo(winner: TWinnerReq) {
        const { playerId, gameId, provider } = winner
        const playerInfo = await this.playersClient.getPlayer(playerId)
        const gameInfo = await this.gamesClient.getGame({ provider, uuid: gameId })
        const name = obfuscare(playerInfo.nickname) || obfuscare(playerInfo.email) || obfuscare(playerInfo.phone)
        const timestamp = new Date(winner.timestamp).getTime()
        return {
            player: {
                id: playerId,
                name,
                avatarUrl: playerInfo.avatarUrl,
            },
            game: {
                id: gameInfo.id,
                name: gameInfo.name,
                imageUrl: gameInfo.imageUrl,
                provider: gameInfo.provider,
            },
            win: {
                amount: winner.amount,
                currency: winner.currency,
                sessionId: winner.sessionId,
                transactionId: winner.transactionId,
                timestamp,
            },
        }
    }

    async getCurrentWinnersByCurrency(currency: string) {
        const currentWinners = this.lastWinnersAggregate.getList(currency)
        const currentWinnersInfo = await Promise.all(currentWinners.map(winner => this.getWinnerInfo(winner)))
        return currentWinnersInfo
    }

    async getTopWinnersByCurrency(currency: string) {
        const topWinners = this.topWinnersAggregate.getList(currency)
        const topWinnersInfo = await Promise.all(topWinners.map(winner => this.getWinnerInfo(winner)))
        return topWinnersInfo
    }
}
