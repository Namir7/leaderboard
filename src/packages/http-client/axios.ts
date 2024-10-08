import axios, { Axios } from 'axios'

export default ({ port, host }:
    { port: string, host: string }): Axios => axios.create({
    baseURL: `http://${host}:${port}`,
    headers: {
        'x-actor-type': 'service',
        'x-actor-id': 'win-event-consumer',
    },
})
