export class WinsDBManager {
    knex
    table = 'wins'

    constructor(dbProvider) {
        this.knex = dbProvider
    }

    async saveRecord({ currency, amount, userId, hourlyTimestamp }) {
        const res = await this.knex(this.table).insert({ currency, amount, userId, hourlyTimestamp })
            .onConflict(['hourlyTimestamp', 'userId', 'currency'])
            .merge({ amount: this.knex.raw('"wins"."amount" + :amount', { amount }), currency })
        const items = await this.knex(this.table).select('*')
        console.log(items)
        return res
    }
}
