export type AppConfig = {
    nodeEnv: string
    logLevel: string

    host: string
    port: number
}

const nodeEnv = process.env.NODE_ENV ?? 'prod'
const logLevel = process.env.LOG_LEVEL ?? 'warn'

const host = process.env.HTTP_HOST ?? '127.0.0.1'
const port = Number(process.env.HTTP_PORT ?? 80)

export const appConfig: AppConfig = {
    nodeEnv,
    logLevel,
    host,
    port,
}
