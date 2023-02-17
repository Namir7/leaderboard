import { IServiceHealth } from '../../interface/IServiceHealth.js'

const getStatusFromDependencies = deps => deps.reduce((acc, { status }) => {
    if (acc === 'fail' || status === 'fail') return 'fail'
    if (acc === 'check' || status === 'check') return 'check'
    return 'ok'
}, 'ok')

const getReasonFromDependencies = deps => deps
    .filter(dep => dep.status !== 'ok')
    .map(dep => `${dep.name} (${dep.status}): ${dep.reason}`)
    .join('; ')


export class Healthchecker {
    usersHealth: IServiceHealth;
    gamesHealth: IServiceHealth;
    rabbitHealth: IServiceHealth;

    constructor(deps: {
        usersHealth: IServiceHealth;
        gamesHealth: IServiceHealth;
        rabbitHealth: IServiceHealth;
    }) {
        this.usersHealth = deps.usersHealth
        this.gamesHealth = deps.gamesHealth
        this.rabbitHealth = deps.rabbitHealth
    }

    async getHealth() {
        const dependencies = [{
            name: 'rabbitmq',
            ...await this.rabbitHealth.getHealth(),
        }, {
            name: 'games',
            ...await this.gamesHealth.getHealth(),
        }, {
            name: 'users',
            ...await this.usersHealth.getHealth(),
        }]

        const status = getStatusFromDependencies(dependencies)
        const reason = getReasonFromDependencies(dependencies)
        return {
            serviceName: 'win-event-consumer',
            lastChecked: new Date(),
            status,
            reason,
            details: {
                memory: process.memoryUsage,
                dependencies,
            }
        }
    }}
