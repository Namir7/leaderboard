export interface MessagesConsumer {
    consume(): void | Promise<void>

    registerResolver<P>(
        queue: string,
        eventName: string,
        handler: (payload: P) => void | Promise<void>,
    ): void
}
