import { TWinnerRes } from '../../../types/index.js'

export interface INotificationsService {
    createNotification: ({ recipients, winner }: { recipients: Array<string>, winner: TWinnerRes }) => void
}
