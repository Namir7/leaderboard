export interface MessagesPublisher {
    publish<P>(exchanger: string, routingKey: string, payload: P): Promise<void>
}
