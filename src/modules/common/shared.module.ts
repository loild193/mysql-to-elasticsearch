import { Global, Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { ElasticsearchModule } from '@nestjs/elasticsearch'
import { databaseConfig } from 'src/config/database.config'
import { MysqlElsTypeOrmModule } from './MysqlElsTypeOrmModule.module'

const autoImport = (providers: any) => {
    return Object.keys(providers).map((providerName) => providers[providerName])
}

@Global()
@Module({
    imports: [
        ConfigModule.forRoot({
            envFilePath: ['.env', `.env.${process.env.STAGE}`, `.env.${process.env.NODE_ENV}`],
            isGlobal: true,
            load: [databaseConfig],
        }),
        MysqlElsTypeOrmModule,
        ElasticsearchModule.register({
            node: 'http://localhost:9200', // Connect to ES
        }),
    ],
    providers: [],
    exports: [MysqlElsTypeOrmModule, ElasticsearchModule],
})
export class SharedModule {}
