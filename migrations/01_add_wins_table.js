/** @param  {import('knex').Knex} knex*/
export const up = async knex => {

  await knex.schema.createTable('wins',table =>{
    table.string("playerId").notNullable();
	  table.string("currency").notNullable();
	  table.integer("amount").notNullable();
	  table.integer("hourlyTimestamp").notNullable();
    table.primary(["playerId", "hourlyTimestamp", "currency"])
  })

}

/** @param  {import('knex').Knex} knex*/
export const down = async knex => {
  await knex.schema.dropTableIfExists("wins")
}