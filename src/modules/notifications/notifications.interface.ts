import { WinResponse } from '../wins/types/win-reponse.type'

export interface INotificationsService {
    createNotification: ({ recipients, winner }: { recipients: Array<string>, winner: WinResponse }) => void
}
