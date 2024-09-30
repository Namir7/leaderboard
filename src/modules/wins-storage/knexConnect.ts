/* DEPRICATED */

import knex from 'knex'
import { DbConfig } from '../../config/includes/db.config'

export const connectDb = (connection: DbConfig) => knex({
    client: 'postgres',
    connection,
    pool: { min: 1, max: 4 },
})
