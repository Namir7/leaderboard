/* DEPRICATED */

export type DbConfig = {
    host:string,
    port:string,
    user:string,
    password:string,
    database:string,
}

const host = process.env.DB_HOST
const port = process.env.DB_PORT
const user = process.env.DB_USER
const password = process.env.DB_PASSWORD
const database = process.env.DB_NAME

export const dbConfig: DbConfig = {
    host,
    port,
    user,
    password,
    database,
}
