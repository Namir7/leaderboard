export interface MessageConsumer {
    handleMessage<T = any>(msg: T): void | Promise<void>
}
