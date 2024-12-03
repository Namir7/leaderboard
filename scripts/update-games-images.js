/**
 * @description Update games images
 */
import Redis from 'ioredis'
import { randomUUID } from 'crypto'

/**
 * @example "https://example.com"
 */
const oldUrl = process.argv[2]
const newUrl = process.argv[3]

const topWinsPrefix =
    process.env.TOP_WINS_REDIS_PREFIX || 'leaderboard_top_wins_'
const lastWinsPrefix =
    process.env.LAST_WINS_REDIS_PREFIX || 'leaderboard_last_wins_'
const topActualWinsPrefix =
    process.env.TOP_ACTUAL_WINS_REDIS_PREFIX || 'leaderboard_top_recent_wins_'

if (!oldUrl || !isValidAddress(oldUrl)) {
    throw new Error(`Old url Argument not passed or not valid: ${oldUrl}`)
}

if (!newUrl || !isValidAddress(newUrl)) {
    throw new Error(`Url Argument not passed or not valid: ${newUrl}`)
}

const redisHost = process.env.REDIS_HOST || '0.0.0.0'
const redisPort = Number(process.env.REDIS_PORT) || 6379
const redisUsername = process.env.REDIS_USERNAME
const redisPassword = process.env.REDIS_PASSWORD
const redisDb = Number(process.env.REDIS_DB) || 0

const main = async () => {
    console.log('Start script...')
    const redis = new Redis({
        host: redisHost,
        port: redisPort,
        username: redisUsername,
        password: redisPassword,
        db: redisDb,
    })

    const backupId = await backup(redis, [
        ...(await redis.keys(`${topWinsPrefix}*`)),
        ...(await redis.keys(`${lastWinsPrefix}*`)),
        ...(await redis.keys(`${topActualWinsPrefix}*`)),
    ])

    const oldOrigin = new URL(oldUrl).origin
    const newOrigin = new URL(newUrl).origin

    const mapEntry = entry => ({
        ...entry,
        payload: {
            ...entry.payload,
            game: {
                ...entry.payload.game,
                // Conditionally update
                ...(entry.payload.game.imageUrl &&
                    new URL(entry.payload.game.imageUrl).origin ===
                        oldOrigin && {
                        imageUrl: entry.payload.game.imageUrl.replace(
                            new URL(entry.payload.game.imageUrl).origin,
                            newOrigin,
                        ),
                    }),
            },
        },
    })

    try {
        /* Top Wins */
        const topWinsKeys = await redis.keys(`${topWinsPrefix}*`)
        console.log('Update top-wins: ', topWinsKeys)

        for (const source of topWinsKeys) {
            await updateSortedSet(redis, source, mapEntry)
        }

        /* Last Wins */
        const lastWinsKeys = await redis.keys(`${lastWinsPrefix}*`)
        console.log('Update last-wins: ', lastWinsKeys)

        for (const source of lastWinsKeys) {
            await updateList(redis, source, mapEntry)
        }

        /* Top Actual Wins */
        const topActualWins = await redis.keys(`${topActualWinsPrefix}*`)
        console.log('Update top-actual-wins: ', topActualWins)

        for (const source of topActualWins) {
            await updateSortedSet(redis, source, mapEntry)
        }

        await cleanupBackup(redis, backupId)
        process.exit(0)
    } catch (error) {
        console.error(
            `Error occured while running scirpt. Backup data saved with prefix: ${backupId}`,
        )
        console.error(error)
        process.exit(1)
    }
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

async function backup(redis, sources) {
    const prefix = 'leaderbord_backup_' + new Date().valueOf() + '_'

    const saveSortedSet = async key => {
        await redis.zunionstore(prefix + key, 1, key)
    }

    // Из type = list только last-wins
    // Ничего страшного, если не будет backup-a
    const saveList = async key => {}

    for (const key of sources) {
        const type = await redis.type(key)

        switch (type) {
            case 'zset':
                await saveSortedSet(key)
                break

            case 'list':
                await saveList(key)
                break
            default:
                throw new Error(`Backup type: ${key} not implemented`)
        }
    }

    return prefix
}

async function cleanupBackup(redis, id) {
    const backups = await redis.keys(`${id}*`)

    for (const key of backups) {
        await redis.del(key)
    }
}

main()
