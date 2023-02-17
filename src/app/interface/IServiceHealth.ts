export interface IServiceHealth {
    getHealth(): Promise<{ status: string, reason: string }>
}
