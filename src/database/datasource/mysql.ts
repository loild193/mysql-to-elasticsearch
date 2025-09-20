import { ConfigService } from '@nestjs/config'
import { config } from 'dotenv'
import * as path from 'path'
import { DataSourceOptions } from 'typeorm'

const stage = process.env.STAGE

config({ path: stage ? `.env.${stage}` : '.env' })

const configService = new ConfigService()

export const mysqlConfig: DataSourceOptions = {
    type: 'mysql',
    host: configService.get('DB_HOST') || 'localhost',
    port: configService.get('DB_PORT') || 3306,
    username: configService.get('DB_USERNAME'),
    password: configService.get('DB_PASSWORD'),
    database: configService.get('DB_DATABASE'),
    synchronize: false,
    migrationsTableName: 'typeorm_migrations',
    migrationsRun: false,
    maxQueryExecutionTime: parseInt(configService.get('DB_MAX_QUERY_EXECUTION_TIME') || '15000', 10) || 15000,
    logging: process.env.DB_LOGGING === 'true' ? true : ['warn', 'error'],
    entities: [path.resolve(__dirname, '../../entities/*.entity{.ts,.js}')],
    migrations: [path.resolve(__dirname, '../../database/migrations/*{.ts,.js}')],
}
