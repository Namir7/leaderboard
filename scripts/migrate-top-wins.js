/**
 * @description Migrate from json to redis
 */
import Redis from 'ioredis'
import { readFileSync } from 'fs'
import { resolve } from 'path'

const file = resolve(process.env.FILE)
const capacity = Number(process.env.CAPACITY) || 10
const redisPrefix = process.env.REDIS_PREFIX || 'leaderboard_top_wins_'

const redisHost = process.env.REDIS_HOST || '0.0.0.0'
const redisPort = Number(process.env.REDIS_PORT) || 6379
const redisUsername = process.env.REDIS_USERNAME
const redisPassword = process.env.REDIS_PASSWORD
const redisDb = Number(process.env.REDIS_DB) || 0

if (!file) {
    throw new Error('No file defined')
}

const main = async () => {
    let redis

    try {
        const data = readFileSync(file, 'utf8')
        const winsMap = JSON.parse(data)

        const redis = new Redis({
            host: redisHost,
            port: redisPort,
            username: redisUsername,
            password: redisPassword,
            db: redisDb,
        })

        for (const [currency, entries] of Object.entries(winsMap)) {
            const key = redisPrefix + currency.toLowerCase()
            let i = 0

            for (const entry of entries) {
                if (i > capacity) break

                const payload = formatMessage(entry)

                await redis.zadd(
                    key,
                    'NX',
                    payload.amount,
                    JSON.stringify({
                        amount: payload.amount,
                        payload,
                    }),
                )

                i++
            }

            redis.zremrangebyrank(key, 0, -capacity + 1)
        }

        console.log('script ended successfully')
        process.exit(0)
    } catch (err) {
        console.log('Error occured while running script: ', err)
        await rollback(redis)
        process.exit(1)
    }
}

async function rollback(redis) {
    const recorded = await redis.keys(redisPrefix + '*')

    for (const key of recorded) {
        await redis.del(key)
    }
}

function formatMessage(raw) {
    return {
        playerId: raw.data.playerId,
        amount: raw.data.amount,
        currency: raw.data.currency,
        game: raw.data.game,
        timestamp: new Date(raw.timestamp).valueOf(),
    } 
}

main()
