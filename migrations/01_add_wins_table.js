/** @param  {import('knex').Knex} knex*/
export const up = async knex => {
    await knex.schema.createTable('wins', table => {
        table.string('userId').notNullable()
        table.string('currency').notNullable()
        table.decimal('amount').notNullable()
        table.integer('hourlyTimestamp').notNullable()
        table.primary(['userId', 'hourlyTimestamp', 'currency'])
    })
}

/** @param  {import('knex').Knex} knex*/
export const down = async knex => {
    await knex.schema.dropTableIfExists('wins')
}
