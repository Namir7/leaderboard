/* DEPRICATED */

import knex from 'knex'

export default connection => knex({
    client: 'postgres',
    connection,
    pool: { min: 1, max: 4 },
})
