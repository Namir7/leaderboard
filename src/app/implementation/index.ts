import { obfuscare } from '../common/index.js'
import { ILastWinnersAggregate } from '../interface/aggredates/lastWinnersAggregate.js'
import { ITopWinnersAggregate } from '../interface/aggredates/topWinnersAggregate.js'
import { IGamesController } from '../interface/controllers/games.js'
import { IPlayersController } from '../interface/controllers/players.js'
import { INotificationsService } from '../interface/infra/amqpClient/notifications.js'
import { TWinnerReq } from '../types/index.js'
import { TopWinnersRepository } from './repository/topWinners.js'
import { IApp } from '../interface/index.js'

export class App implements IApp {
    // private winnersController: IWinnersController
    private topWinnersAggregate: ITopWinnersAggregate
    private lastWinnersAggregate: ILastWinnersAggregate
    private playersController: IPlayersController
    private gamesController: IGamesController
    private notificationsService: INotificationsService
    // private timer: NodeJS.Timer
    // private timeInterval: number
    logger
    constructor({
        topWinnersAggregate,
        lastWinnersAggregate,
        playersController,
        gamesController,
        notificationsService,
        logger,
    } : {
        // lastWinnersController: ILastWinnersController,
        // topWinnersController: ITopWinnersController,
        // winnersController: IWinnersController,
        topWinnersAggregate: ITopWinnersAggregate,
        lastWinnersAggregate: ILastWinnersAggregate
        playersController: IPlayersController,
        gamesController: IGamesController,
        notificationsService: INotificationsService,
        // timeInterval: number
        logger
    }) {
        // this.lastWinnersController = lastWinnersController
        // this.topWinnersController = topWinnersController
        // this.winnersController = winnersController
        this.topWinnersAggregate = topWinnersAggregate
        this.lastWinnersAggregate = lastWinnersAggregate
        this.playersController = playersController
        this.gamesController = gamesController
        this.notificationsService = notificationsService
        // this.timeInterval = timeInterval
        this.logger = logger
    }

    // ToDo вынести в отдельную сущность
    // Возможно не понадобится
    // start

    // newWinnerByCurrency({ currency, winner }: { currency: string; winner: TWinnerReq }) {
    //     this.winnersController.addWinnerByCurrency({ currency, winner })
    // }

    // startWatchWinners() {
    //     this.timer = setInterval(async () => {
    //         try {
    //             for (const currency of this.winnersController.winnersMap.keys()) {
    //                 const publicWinners = this.winnersController.pickWinnersByCurrency(currency)
    //                 await Promise.all(publicWinners.map(winner => this.addWinnerByCurrency({ currency, winner })))
    //             }
    //         } catch (error) {
    //             this.logger('something wrong')
    //             clearInterval(this.timer)
    //         }
    //     }, this.timeInterval)
    // }

    // stopWatchWinners() {
    //     clearInterval(this.timer)
    // }

    // end

    async addWinnerByCurrency({ currency, winner }: { currency: string, winner: TWinnerReq }) {
        this.lastWinnersAggregate.add({ currency, item: winner })
        if (this.topWinnersAggregate.add({ currency, item: winner })) {
            TopWinnersRepository.save(this.topWinnersAggregate)
        }
        const winnerInfo = await this.getWinnerInfo(winner)
        this.notificationsService.createNotification({ recipients: ['player', 'guest'], winner: winnerInfo })
    }

    async getWinnerInfo(winner: TWinnerReq) {
        const { playerId, gameId, provider } = winner
        const playerInfo = await this.playersController.getPlayer(playerId)
        const gameInfo = await this.gamesController.getGame({ provider, uuid: gameId })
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
