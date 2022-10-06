// Пока что забыть о существовании!!
// import { TWinnerReq } from '../types/index.js'
//
// export interface IWinnersController {
//     winnersMap : Map<string, Array<TWinnerReq>>
//     addWinnerByCurrency: ({ currency, winner }: {currency: string, winner: TWinnerReq }) => void
//     getWinnersByCurrency: (currency: string) => Array<TWinnerReq>
//     pickWinnersByCurrency: (currency: string) => Array<TWinnerReq>
//     removeWinnerByCurrency: (currency: string) => void
// }
//
// export class WinnersController implements IWinnersController {
//     winnersMap: Map<string, Array<TWinnerReq>>
//     private limitAmountMap: Map<string, number>
//
//     constructor(limitAmountMap: Map<string, number>) {
//         this.limitAmountMap = limitAmountMap
//     }
//
//     private setWinnersByCurrency(currency: string) {
//         if (!this.winnersMap.has(currency)) this.winnersMap.set(currency, [])
//     }
//
//     addWinnerByCurrency({ currency, winner }: {currency: string, winner: TWinnerReq }) {
//         const winners = this.getWinnersByCurrency(currency)
//         winners.push(winner)
//     }
//
//     getWinnersByCurrency(currency: string) : Array<TWinnerReq> {
//         this.setWinnersByCurrency(currency)
//         return this.winnersMap.get(currency)
//     }
//
//     pickWinnersByCurrency(currency: string) {
//         const winners = this.getWinnersByCurrency(currency)
//         const limit = this.limitAmountMap.get(currency) ?? 0
//         const publicWinners = winners.filter(({ amount }) => amount >= limit)
//         if (publicWinners.length === 0) {
//             const maxWinner = winners.reduce((acc, curr) => (acc.amount > curr.amount ? acc : curr))
//             publicWinners.push(maxWinner)
//         }
//         return publicWinners
//     }
//
//     removeWinnerByCurrency(currency: string) {
//         this.winnersMap.delete(currency)
//     }
// }
