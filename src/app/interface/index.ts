import { TWinnerReq, TWinnerRes } from '../types/index.js'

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
