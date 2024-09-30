export type HealthConfig = {
    games: {
        host: string
        port: string
    }
    users: {
        host: string
        port: string
    }
}

const games = {
    host: process.env.HEALTH_GAMES_HOST ?? 'games',
    port: process.env.HEALTH_GAMES_PORT ?? '80',
}

const users = {
    host: process.env.HEALTH_USERS_HOST ?? 'users',
    port: process.env.HEALTH_USERS_PORT ?? '80',
}

export const healthConfig: HealthConfig = {
    games,
    users,
}
