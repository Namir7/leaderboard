import { parseIntervalLabel } from '../../utils/parse-interval-label.js'

type TopWins = {
    redisPrefix: string
    capacity: number
}

type LastWins = {
    redisPrefix: string
    capacity: number
}

type TopActualWins = {
    redisPrefix: string
    retention: number
    bucketSize: number
}

export type WinsConfig = {
    topWins: TopWins
    lastWins: LastWins
    topActualWins: TopActualWins
}

const topWinsPrefixDefault = 'leaderboard_top_wins_'
const lastWinsPrefixDefault = 'leaderboard_last_wins_'
const topActualWinsPrefixDefault = 'leaderboard_top_recent_wins_'

const topWins = {
    redisPrefix: process.env.TOP_WINS_REDIS_PREFIX || topWinsPrefixDefault,
    capacity: Number(process.env.TOP_WINS_CAPACITY) || 10,
}

const lastWins = {
    redisPrefix: process.env.LAST_WINS_REDIS_PREFIX || lastWinsPrefixDefault,
    capacity: Number(process.env.LAST_WINS_CAPACITY) || 10,
}

const topActualWins = {
    redisPrefix: process.env.TOP_ACTUAL_WINS_REDIS_PREFIX || topActualWinsPrefixDefault,
    retention: parseIntervalLabel(
        process.env.TOP_ACTUAL_WINS_RETENTION_LABEL,
        ['month', 'day', 'hour'],
        'TOP_ACTUAL_WINS_RETENTION_LABEL',
        'day',
    ),
    bucketSize: parseIntervalLabel(
        process.env.TOP_ACTUAL_WINS_BUCKET_SIZE_LABEL,
        ['hour', 'minute'],
        'TOP_ACTUAL_WINS_BUCKET_SIZE_LABEL',
        'hour',
    ),
}

export const winsConfig: WinsConfig = {
    topWins,
    lastWins,
    topActualWins,
}
