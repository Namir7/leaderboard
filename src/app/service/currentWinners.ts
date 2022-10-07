// import { TWinnerReq } from '../types/index.js'
//
// export interface ICurrentWinnersService {
//     addWinnerByCurrency: ({ currency, winner }: {currency: string, winner: TWinnerReq }) => void
//     getWinnersByCurrency: (currency: string) => Array<TWinnerReq>
// }
//
// export class CurrentWinnersService implements ICurrentWinnersService {
//     winnersMap: Map<string, Array<TWinnerReq>>
//     limit: number
//
//     constructor(limit: number) {
//         this.winnersMap = new Map()
//         this.limit = limit
//     }
//
//     private setWinnersByCurrency(currency: string) {
//         if (!this.winnersMap.has(currency)) this.winnersMap.set(currency, [])
//     }
//
//     addWinnerByCurrency({ currency, winner }: {currency: string, winner: TWinnerReq }) {
//         const winners = this.getWinnersByCurrency(currency)
//         winners.unshift(winner)
//         winners.length = this.limit
//     }
//
//     getWinnersByCurrency(currency: string) : Array<TWinnerReq> {
//         this.setWinnersByCurrency(currency)
//         return this.winnersMap.get(currency)
//     }
// }
