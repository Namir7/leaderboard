// import assert from 'assert'
// import { TRMGPlayer } from '../types/index.js'
// import { NotFound } from '../errors/index.js'
//
// export interface IPlayersCache {
//     addRMGPlayer: (player: TRMGPlayer) => void
//     getRMGPlayer: (id: string) => TRMGPlayer
//     removeRMGPlayers: () => void
// }
//
// export class PlayersCache implements IPlayersCache {
//     private RMGPlayers: Array<TRMGPlayer>
//
//     constructor() {
//         this.RMGPlayers = []
//     }
//
//     addRMGPlayer(player: TRMGPlayer) {
//         this.RMGPlayers.push(player)
//     }
//
//     getRMGPlayer(id: string) {
//         const player = this.RMGPlayers.find(player => player.id === id)
//         assert(player, new NotFound('player not found'))
//         return player
//     }
//
//     removeRMGPlayers() {
//         this.RMGPlayers = []
//     }
// }
