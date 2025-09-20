import { registerAs } from '@nestjs/config'

function getEnv() {
    const type = process.env.DB_TYPE || 'mysql'
    const schema = process.env.DB_SCHEMA || 'public'
    const database = process.env.DB_DATABASE
    const username = process.env.DB_USERNAME
    const password = process.env.DB_PASSWORD
    const host = process.env.DB_HOST
    const port = parseInt(process.env.DB_PORT || '3306')
    const servicePort = parseInt(process.env.SERVICE_PORT || '8001')
    const logging = process.env.DB_LOGGING === 'true' ? true : ['warn', 'error']
    const maxQueryExecutionTime = parseInt(process.env.DB_MAX_QUERY_EXECUTION_TIME || '10', 10) || 30_000

    return {
        type,
        schema,
        database,
        username,
        password,
        host,
        port,
        servicePort,
        logging,
        maxQueryExecutionTime,
    }
}

export const databaseConfig = registerAs('database', () => {
    return getEnv()
})
