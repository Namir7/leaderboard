import { MessageBroker } from '../../message-broker/message-broker'
import { CheckHealth } from '../interfaces/healthcheck.interface'

type Container = {
    /*
        TOOD: по-хорошему класс MessageBroker
        нужно разделить на три отдельных:
        AmqpManager - который отвечает за коннект, реконнект
        Consumer - для регистарции обработчиков messages с rmq
        Publisher - для отправки сообщений

        и здесь, как зависимость, подтягивать только AmqpManager
    */
    messageBroker: MessageBroker
}

export class AmqpHealth implements CheckHealth {
    private messageBroker: MessageBroker

    constructor(container: Container) {
        this.messageBroker = container.messageBroker
    }

    getHealth() {
        const { isConnected } = this.messageBroker

        return { name: 'amqp', status: isConnected ? 'ok' : 'fail' }
    }
}
