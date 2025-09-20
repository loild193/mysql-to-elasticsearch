import { Module } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm'
import path from 'path'
import { databaseConfig } from 'src/config/database.config'
import * as entities from 'src/entity'
import * as repositories from 'src/repository'

const autoImport = (providers: any) => {
    return Object.keys(providers).map((providerName) => providers[providerName])
}

// Main function to configure TypeORM options
export const getTypeOrmOptions = (configService: ConfigService, enableLogging = false) => {
    const options = {
        type: 'mysql',
        host: configService.getOrThrow('database.host'),
        port: configService.getOrThrow('database.port'),
        username: configService.getOrThrow('database.username'),
        password: configService.getOrThrow('database.password'),
        database: configService.getOrThrow('database.database'),
        migrationsTableName: 'typeorm_migrations',
        migrationsRun: false,
        logging: enableLogging ? true : configService.get('database.logging'),
        maxQueryExecutionTime: configService.get('database.maxQueryExecutionTime') || 15000,
        entities: [path.resolve(__dirname, '../../entity/*.entity{.ts,.js}')],
        migrations: [path.resolve(__dirname, '../../database/migrations/**/*{.ts,.js}')],
        cli: {
            migrationsDir: 'src/database/migrations',
        },
        autoLoadEntities: true,
        applicationName: process.env.SERVICE_NAME,
        synchronize: false,
    } as Partial<TypeOrmModuleOptions>

    return {
        ...options,
    } as TypeOrmModuleOptions
}

@Module({
    imports: [
        ConfigModule.forRoot({
            envFilePath: ['.env', `.env.${process.env.STAGE}`, `.env.${process.env.NODE_ENV}`],
            isGlobal: true,
            load: [databaseConfig],
        }),

        TypeOrmModule.forRootAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => getTypeOrmOptions(configService),
        }),

        TypeOrmModule.forFeature([...autoImport(entities)]),
    ],
    providers: [...autoImport(repositories)],
    exports: [TypeOrmModule, ...autoImport(repositories)],
})
export class MysqlElsTypeOrmModule {}
