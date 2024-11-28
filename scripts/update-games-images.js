/**
 * @description Update games images
 */
import Redis from 'ioredis'

/**
 * @example "https://example.com"
 */
const url = process.argv[2]

const topWinsPrefix =
    process.env.TOP_WINS_REDIS_PREFIX || 'leaderboard_top_wins_'
const lastWinsPrefix =
    process.env.LAST_WINS_REDIS_PREFIX || 'leaderboard_last_wins_'
const topActualWinsPrefix =
    process.env.TOP_ACTUAL_WINS_REDIS_PREFIX || 'leaderboard_top_recent_wins_'

if (!url || !isValidAddress(url)) {
    throw new Error(`Url Argument not passed or not valid: ${url}`)
}

const redisHost = process.env.REDIS_HOST || '0.0.0.0'
const redisPort = Number(process.env.REDIS_PORT) || 6379
const redisUsername = process.env.REDIS_USERNAME
const redisPassword = process.env.REDIS_PASSWORD
const redisDb = Number(process.env.REDIS_DB) || 0

const main = async () => {
    const redis = new Redis({
        host: redisHost,
        port: redisPort,
        username: redisUsername,
        password: redisPassword,
        db: redisDb,
    })

    const origin = new URL(url).origin

    const mapEntry = entry => ({
        ...entry,
        payload: {
            ...entry.payload,
            game: {
                ...entry.payload.game,
                // Conditionally update
                ...(!!entry.payload.game.imageUrl && {
                    imageUrl: entry.payload.game.imageUrl.replace(
                        new URL(entry.payload.game.imageUrl).origin,
                        origin,
                    ),
                }),
            },
        },
    })

    /* Top Wins */
    const topWinsKeys = await redis.keys(`${topWinsPrefix}*`)

    for (const source of topWinsKeys) {
        await updateSortedSet(redis, source, mapEntry)
    }

    /* Last Wins */

    const lastWinsKeys = await redis.keys(`${lastWinsPrefix}*`)

    for (const source of lastWinsKeys) {
        await updateList(redis, source, mapEntry)
    }

    /* Top Actual Wins */

    const topActualWins = await redis.keys(`${topActualWinsPrefix}*`)

    for (const source of topActualWins) {
        await updateSortedSet(redis, source, mapEntry)
    }

    process.exit(0)
}

function isValidAddress(value) {
    try {
        new URL(value)
        return true
    } catch {
        return false
    }
}

async function updateSortedSet(redis, source, mapper) {
    const data = await redis.zrevrange(source, 0, -1, 'WITHSCORES')

    const entries = data
        .filter((_, i) => (i + 1) % 2 === 1)
        .map(str => JSON.parse(str))

    const scores = data
        .filter((_, i) => (i + 1) % 2 === 0)
        .map(str => Number(str))

    await redis.del(source)

    for (let i = 0; i < entries.length; i++) {
        const entry = entries[i]
        const score = scores[i]

        const updated = mapper(entry)
        await redis.zadd(source, 'NX', score, JSON.stringify(updated))
    }
}

async function updateList(redis, source, mapper) {
    const data = await redis.lrange(source, 0, -1)
    const entries = data.map(str => JSON.parse(str))

    await redis.del(source)

    for (const entry of entries) {
        const updated = mapper(entry)

        await redis.lpush(source, JSON.stringify(updated))
    }
}

main()
