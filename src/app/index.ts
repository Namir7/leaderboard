import { obfuscare } from './common/index.js'
import { ICurentWinnersController } from './controllers/currentWinners'
import { IGamesController } from './controllers/games'
import { IPlayersController } from './controllers/players'
import { ITopWinnersController } from './controllers/topWinners'
// import { IWinnersController } from './controllers/winners'
import { INotificationsService } from './service/notifications'
import { TWinnerReq, TWinnerRes } from './types'

export interface IApp {
    logger
    addWinnerByCurrency: ({ currency, winner }: { currency: string, winner: TWinnerReq }) => Promise<void>
    getWinnerInfo: (winner: TWinnerReq) => Promise<TWinnerRes>
    getCurrentWinnersByCurrency: (currency: string) => Promise<Array<TWinnerRes>>
    getTopWinnersByCurrency: (currency: string) => Promise<Array<TWinnerRes>>
    // newWinnerByCurrency: ({ currency, winner }: { currency: string, winner: TWinnerReq }) => void
    // startWatchWinners: () => void
    // stopWatchWinners: () => void
}

export class App implements IApp {
    private currentWinnersController: ICurentWinnersController
    private topWinnersController: ITopWinnersController
    // private winnersController: IWinnersController
    private playersController: IPlayersController
    private gamesController: IGamesController
    private notificationsService: INotificationsService
    // private timer: NodeJS.Timer
    // private timeInterval: number
    logger

    // eslint-disable-next-line max-len
    constructor({ currentWinnersController, topWinnersController, playersController, gamesController, notificationsService, logger } : {
            currentWinnersController: ICurentWinnersController,
            topWinnersController: ITopWinnersController,
            // winnersController: IWinnersController,
            playersController: IPlayersController,
            gamesController: IGamesController,
            notificationsService: INotificationsService,
            // timeInterval: number
            logger
          }) {
        this.currentWinnersController = currentWinnersController
        this.topWinnersController = topWinnersController
        // this.winnersController = winnersController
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
        this.currentWinnersController.addWinnerByCurrency({ currency, winner })
        this.topWinnersController.addWinnerByCurrency({ currency, winner })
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
        const currentWinners = this.currentWinnersController.getWinnersByCurrency(currency)
        const currentWinnersInfo = await Promise.all(currentWinners.map(winner => this.getWinnerInfo(winner)))
        return currentWinnersInfo
    }

    async getTopWinnersByCurrency(currency: string) {
        const topWinners = await this.topWinnersController.getWinnersByCurrency(currency)
        const topWinnersInfo = await Promise.all(topWinners.map(winner => this.getWinnerInfo(winner)))
        return topWinnersInfo
    }
}
