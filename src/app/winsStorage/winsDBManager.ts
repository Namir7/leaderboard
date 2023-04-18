export class WinsDBManager {
    knex
    table = 'wins'

    constructor(dbProvider) {
        this.knex = dbProvider
    }

    saveRecord({ currency, amount, playerId, hourlyTimestamp }) {
        return this.knex(this.table).insert({ currency, amount, playerId, hourlyTimestamp })
            .onConflict(['hourlyTimestamp', 'playerId', 'currency'])
            .merge({ amount: this.knex.raw('"wins"."amount" + :amount', { amount }), currency })
    }
}
