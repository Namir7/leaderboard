/* DEPRICATED */

export class WinsDBManager {
    knex
    table = 'wins'

    constructor(dbProvider) {
        this.knex = dbProvider
    }

    saveRecord({ currency, amount, userId, hourlyTimestamp }) {
        return this.knex(this.table).insert({ currency, amount, userId, hourlyTimestamp })
            .onConflict(['hourlyTimestamp', 'userId', 'currency'])
            .merge({ amount: this.knex.raw('"wins"."amount" + :amount', { amount }), currency })
    }
}
