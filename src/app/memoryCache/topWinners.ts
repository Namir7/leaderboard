// import { TWinnerReq } from '../types/index.js'
//
// export interface ITopWinnersCache {
//     addWinnerByCurrency: ({ currency, winner }: {currency: string, winner: TWinnerReq }) => void
//     addWinnersByCurrency({ currency, winners }: {currency: string, winners: Array<TWinnerReq> })
//     getWinnersByCurrency: (currency: string) => Array<TWinnerReq>
//     checkWinnerInTop: ({ currency, winner }: { currency: string, winner: TWinnerReq }) => boolean
// }
//
// export class TopWinnersCache implements ITopWinnersCache {
//     winnersMap: Map<string, Array<TWinnerReq>>
//     limit: number
//
//     constructor({ winnersMap, limit }: { winnersMap: Map<string, Array<TWinnerReq>>, limit: number }) {
//         this.limit = limit
//         this.winnersMap = winnersMap
//     }
//
//     setWinnersByCurrency(currency: string) {
//         if (!this.winnersMap.has(currency)) this.winnersMap.set(currency, [])
//     }
//
//     private checkWin({ winner, winnersByCurrency }
//         : { winner: TWinnerReq, winnersByCurrency: Array<TWinnerReq>}): { index: number } {
//         const index = winnersByCurrency.findIndex(({ amount, timestamp }) => {
//             if (amount === winner.amount) {
//                 return timestamp < winner.timestamp
//             }
//             return amount < winner.amount
//         })
//         return { index }
//     }
//
//     private checkLimit(winnersByCurrency: Array<TWinnerReq>) {
//         if (winnersByCurrency.length > this.limit) {
//             winnersByCurrency.length = this.limit
//         }
//     }
//
//     addWinnerByCurrency({ currency, winner }: {currency: string, winner: TWinnerReq }) {
//         const winnersByCurrency = this.getWinnersByCurrency(currency)
//         const { index } = this.checkWin({ winner, winnersByCurrency })
//         if (index === -1) {
//             winnersByCurrency.push(winner)
//         } else {
//             winnersByCurrency.splice(index, 0, winner)
//         }
//         this.checkLimit(winnersByCurrency)
//     }
//
//     addWinnersByCurrency({ currency, winners }: { currency: string; winners: Array<TWinnerReq> }) {
//         this.getWinnersByCurrency(currency).push(...winners)
//     }
//
//     getWinnersByCurrency(currency: string) : Array<TWinnerReq> {
//         this.setWinnersByCurrency(currency)
//         return this.winnersMap.get(currency)
//     }
//
//     checkWinnerInTop({ currency, winner }: { currency: string, winner: TWinnerReq }) {
//         const winnersByCurrency = this.getWinnersByCurrency(currency)
//         const index = winnersByCurrency.findIndex(({ playerId }) => playerId === winner.playerId)
//         return index >= 0
//     }
// }
