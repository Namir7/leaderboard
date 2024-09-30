export type ExternalClientConfig = {
    host: string
    port: string
    mock: boolean
}

export type ClientsConfig = {
    users: ExternalClientConfig
    games: ExternalClientConfig
}

const users = {
    host: process.env.USERS_CLIENT_HOST ?? 'users',
    port: process.env.USERS_CLIENT_PORT ?? '80',
    mock: process.env.USERS_CLIENT_MOCK === 'true',
}

const games = {
    host: process.env.GAMES_CLIENT_HOST ?? 'games',
    port: process.env.GAMES_CLIENT_PORT ?? '80',
    mock: false,
}

export const clientsConfig: ClientsConfig = {
    games,
    users,
}
