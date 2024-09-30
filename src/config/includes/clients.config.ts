export type ExternalClientConfig = {
    host: string
    port: string
}

export type ClientsConfig = {
    games: ExternalClientConfig
    users: ExternalClientConfig
}

const games = {
    host: process.env.HEALTH_GAMES_HOST ?? 'games',
    port: process.env.HEALTH_GAMES_PORT ?? '80',
}

const users = {
    host: process.env.HEALTH_USERS_HOST ?? 'users',
    port: process.env.HEALTH_USERS_PORT ?? '80',
}

export const clientsConfig: ClientsConfig = {
    games,
    users,
}
